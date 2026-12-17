const table = document.querySelector('#table');
const reset = document.querySelector('#Reset');
const feedback = document.querySelector('[role=status]');

function updateRows(bikes) {
    table.replaceChildren();
    for (const bike of bikes) {
        const row = table.insertRow();
        row.id = bike.id;
        row.classList.toggle('unavailable', bike.available === 0);
        row.insertCell().textContent = bike.name;
        row.insertCell().textContent = bike.available || '0 Unavailable';
        const actions = row.insertCell();
        for (const [label, delta] of [['Rent', -1], ['Return', 1]]) {
            const available = bike.available + delta;
            const button = document.createElement('button');
            button.textContent = label;
            button.setAttribute('aria-label', label + ' ' + bike.name);
            button.id = bike.id + '-' + label;
            button.disabled = available < 0 || available > 3;
            button.onclick = () => request('/api/update_bikes', {
                id: bike.id, available, expected: bike.available
            });
            actions.append(button, ' ');
        }
    }
}

async function request(url, data) {
    const focused = document.activeElement;
    const restore = focused === reset || table.contains(focused);
    const controls = document.querySelectorAll('button:enabled');
    controls.forEach(button => button.disabled = true);
    feedback.textContent = '';
    try {
        const response = await fetch(url, data && {method: 'POST', body: new URLSearchParams(data)});
        const result = await response.json();
        if (response.status === 409) {
            updateRows(result.bikes);
            feedback.textContent = result.error + ' Latest counts shown.';
        } else {
            if (!response.ok) throw new Error(result.error);
            updateRows(result);
            if (url === '/api/reset_bikes') feedback.textContent = 'All demo bikes restored to three units each.';
            else if (data) feedback.textContent = data.available < data.expected ? 'Bike rented.' : 'Bike returned.';
        }
    } catch {
        feedback.textContent = 'Could not load the latest counts. Reload before trying again.';
    } finally {
        controls.forEach(button => button.disabled = false);
        if (restore && document.activeElement === document.body) {
            const button = document.getElementById(focused.id);
            const target = button?.disabled ? button.parentElement.querySelector('button:enabled') : button;
            target?.focus();
        }
    }
}

reset.onclick = () => {
    if (window.confirm('Reset all demo bikes to three units each? This replaces every current count.')) {
        request('/api/reset_bikes', {available: 3});
    }
};
request('/api/get_bikes');
