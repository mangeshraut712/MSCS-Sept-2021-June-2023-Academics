"""Module 2B · Adapted from working notebook cells [49] (zero-based)."""
import numpy as np


def add_overtime(df):
    df = df.copy()
    basic_pay = df['annual_salary'] / 2087
    overtime_pay = 1.5 * basic_pay
    df['overtime_hours'] = df['ytd_overtime_gross'] / overtime_pay
    df = df.replace([np.inf, -np.inf], np.nan).dropna(subset=['overtime_hours'], how='all')
    df['ytd_overtime_gross_hours'] = df['overtime_hours']
    return df
