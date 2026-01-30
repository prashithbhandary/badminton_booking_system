import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeFormat',
  standalone: true
})
export class TimeFormatPipe implements PipeTransform {
  
  transform(value: string | Date, format: '12h' | '24h' = '12h'): string {
    if (!value) return '';

    let date: Date;

    if (typeof value === 'string') {
      // Handle time string like "14:30:00" or "2:30 PM"
      if (value.includes(':')) {
        const [hours, minutes] = value.split(':').map(Number);
        date = new Date();
        date.setHours(hours, minutes, 0);
      } else {
        date = new Date(value);
      }
    } else {
      date = value;
    }

    if (isNaN(date.getTime())) {
      return value.toString();
    }

    const hours = date.getHours();
    const minutes = date.getMinutes();

    if (format === '24h') {
      return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
    } else {
      // 12-hour format with AM/PM
      const period = hours >= 12 ? 'PM' : 'AM';
      const hours12 = hours % 12 || 12;
      return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
  }
}

