import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyInr',
  standalone: true
})
export class CurrencyInrPipe implements PipeTransform {
  
  transform(value: number | string, showDecimals: boolean = true): string {
    if (value === null || value === undefined || value === '') {
      return '₹0';
    }

    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    
    if (isNaN(numValue)) {
      return '₹0';
    }

    const formatted = showDecimals 
      ? numValue.toFixed(2) 
      : Math.round(numValue).toString();

    // Add Indian number formatting (lakhs/crores)
    const parts = formatted.split('.');
    const integerPart = parts[0];
    const decimalPart = parts[1];

    // Format with commas for Indian numbering system
    const lastThree = integerPart.substring(integerPart.length - 3);
    const otherNumbers = integerPart.substring(0, integerPart.length - 3);
    const formattedInteger = otherNumbers !== '' 
      ? otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + lastThree
      : lastThree;

    return decimalPart 
      ? `₹${formattedInteger}.${decimalPart}`
      : `₹${formattedInteger}`;
  }
}

