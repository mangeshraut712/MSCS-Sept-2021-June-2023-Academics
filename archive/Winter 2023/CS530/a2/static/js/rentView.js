// Mangesh Raut, CS530: DUI, Assignment 2

function rentView() {
    const table = $('#table');
    const reset = $('#Reset');
    const feedback = $('<p role="status">').insertBefore(table.closest('table'));

    const updateRows = (bikes) => {
        table.empty();
        for (const bike of bikes) {
            const row = $('<tr>').attr('id', bike.id)
                .toggleClass('unavailable', bike.available === 0);
            const image = $('<img class="bike-images" alt="">')
                .attr('src', '/static/img/bikes/' + bike.image);
            row.append($('<td>').append(image), $('<td>').text(bike.name),
                $('<td>').append($('<span>').text(bike.available)));

            if (!bike.available) row.children().last().append($('<small class="d-block">').text('Unavailable'));

            const changeButton = (label, delta) => {
                const available = bike.available + delta;
                return $('<button type="button" class="btn btn-secondary">')
                    .text(label)
                    .attr('aria-label', label + ' ' + bike.name)
                    .attr('id', bike.id + '-' + label)
                    .prop('disabled', available < 0 || available > 3)
                    .on('click', () => request('/api/update_bikes', {id: bike.id, available, expected: bike.available}));
            };
            row.append($('<td>').append(changeButton('Rent', -1), ' ', changeButton('Return', 1)));
            table.append(row);
        }
    };

    // Wait for the latest counts before accepting another change.
    const request = (url, data) => {
        const focused = document.activeElement;
        const restore = focused === reset[0] || table[0].contains(focused);
        const controls = table.find('button:enabled').add(reset);
        controls.prop('disabled', true);
        feedback.empty();
        const response = data ? $.post(url, data) : $.get(url);
        response.done(bikes => {
            updateRows(bikes);
            if (url === '/api/reset_bikes') feedback.text('All demo bikes restored to three units each.');
            else if (data) feedback.text(data.available < data.expected ? 'Bike rented.' : 'Bike returned.');
        }).fail(xhr => {
            if (xhr.status === 409 && xhr.responseJSON) {
                updateRows(xhr.responseJSON.bikes);
                feedback.text(xhr.responseJSON.error + ' Latest counts shown.');
            } else {
                feedback.text('Could not load the latest counts. Reload before trying again.');
            }
        })
            .always(() => {
                controls.prop('disabled', false);
                if (!restore || document.activeElement !== document.body) return;
                const button = document.getElementById(focused.id);
                if (!button) return;
                const target = button.disabled ? button.parentElement.querySelector('button:enabled') : button;
                if (target) target.focus();
            });
    };

    reset.on('click', () => {
        if (window.confirm('Reset all demo bikes to three units each? This replaces every current count.')) {
            request('/api/reset_bikes', {available: 3});
        }
    });
    this.load = () => request('/api/get_bikes');
}
