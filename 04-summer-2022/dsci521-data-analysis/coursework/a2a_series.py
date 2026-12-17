"""Module 2A · Adapted from working notebook cells [39, 49, 60, 68] (zero-based)."""



def standardize(ts):
    scale = ts.std(axis=0, ddof=0)
    return (ts - ts.mean(axis=0)) / scale.mask(scale == 0, 1)


def detrend_weekly(ts):
    averages = ts.groupby(ts.index.day_of_week).transform('mean')
    return ts.div(averages.where(averages != 0))


def smooth(series, r=1):
    if r < 0:
        raise ValueError('Radius must be nonnegative')
    return series.rolling(2 * r + 1, min_periods=1, center=True).mean()


def diff(ts):
    return ts.diff().iloc[1:]
