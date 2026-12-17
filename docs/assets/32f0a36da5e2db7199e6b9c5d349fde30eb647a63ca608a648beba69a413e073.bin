#include <stdio.h>

double getvalue (double, int);


int main ()
 {
  int n;
  double x;
  double series;

  printf("This program calculates e^x\n");
  printf("using sum of (x^k)/k!\n");
  printf("Enter x, n : ");

  if (scanf("%lf%d",&x,&n) != 2 || n < 0) return 1;
  printf("x,n = %8.4lf %4d\n",x,n);

  series = getvalue(x,n);
  printf("e^x = %14.10lf\n",series);

  return(0);
 }

double getvalue (double x,int n)
 {
  // Reuse each Taylor term to avoid integer factorial overflow.
  double term = 1.0;
  double value = term;
  for (int k = 0; k < n; ++k)
   {
    term *= x / (k + 1);
    value += term;
   }
  return value;
 }
