/**
 * Formatters Utility
 * 
 * Utility functions for data formatting, number formatting, date formatting,
 * and other display-related utilities.
 */

// Number formatting options
export interface NumberFormatOptions {
  locale?: string;
  style?: 'decimal' | 'currency' | 'percent' | 'unit';
  currency?: string;
  currencyDisplay?: 'symbol' | 'code' | 'name';
  minimumFractionDigits?: number;
  maximumFractionDigits?: number;
  useGrouping?: boolean;
  signDisplay?: 'auto' | 'never' | 'always' | 'exceptZero';
  unit?: string;
  unitDisplay?: 'short' | 'long' | 'narrow';
}

// Date formatting options
export interface DateFormatOptions {
  locale?: string;
  timeZone?: string;
  year?: 'numeric' | '2-digit';
  month?: 'numeric' | '2-digit' | 'long' | 'short' | 'narrow';
  day?: 'numeric' | '2-digit';
  hour?: 'numeric' | '2-digit';
  minute?: 'numeric' | '2-digit';
  second?: 'numeric' | '2-digit';
  hour12?: boolean;
  weekday?: 'long' | 'short' | 'narrow';
  era?: 'long' | 'short' | 'narrow';
  timeZoneName?: 'long' | 'short' | 'shortOffset' | 'longOffset' | 'shortGeneric' | 'longGeneric';
}

// File size formatting options
export interface FileSizeFormatOptions {
  locale?: string;
  binary?: boolean;
  precision?: number;
}

// Text formatting options
export interface TextFormatOptions {
  maxLength?: number;
  ellipsis?: string;
  preserveWords?: boolean;
  case?: 'lower' | 'upper' | 'capitalize' | 'title';
}

// Number formatting
export function formatNumber(
  value: number,
  options: NumberFormatOptions = {}
): string {
  const {
    locale = 'en-US',
    style = 'decimal',
    currency = 'USD',
    currencyDisplay = 'symbol',
    minimumFractionDigits = 0,
    maximumFractionDigits = 2,
    useGrouping = true,
    signDisplay = 'auto',
    unit,
    unitDisplay = 'short',
  } = options;

  try {
    const formatOptions: Intl.NumberFormatOptions = {
      style,
      minimumFractionDigits,
      maximumFractionDigits,
      useGrouping,
      signDisplay,
    };

    if (style === 'currency') {
      formatOptions.currency = currency;
      formatOptions.currencyDisplay = currencyDisplay;
    }

    if (style === 'percent') {
      formatOptions.style = 'percent';
    }

    if (style === 'unit' && unit) {
      formatOptions.style = 'unit';
      formatOptions.unit = unit;
      formatOptions.unitDisplay = unitDisplay;
    }

    return new Intl.NumberFormat(locale, formatOptions).format(value);
  } catch (error) {
    console.warn('Number formatting error:', error);
    return value.toString();
  }
}

// Currency formatting
export function formatCurrency(
  value: number,
  currency: string = 'USD',
  locale: string = 'en-US',
  options: Partial<NumberFormatOptions> = {}
): string {
  return formatNumber(value, {
    ...options,
    style: 'currency',
    currency,
    locale,
  });
}

// Percentage formatting
export function formatPercentage(
  value: number,
  locale: string = 'en-US',
  options: Partial<NumberFormatOptions> = {}
): string {
  return formatNumber(value, {
    ...options,
    style: 'percent',
    locale,
  });
}

// Date formatting
export function formatDate(
  date: Date | string | number,
  options: DateFormatOptions = {}
): string {
  const {
    locale = 'en-US',
    timeZone = 'UTC',
    year = 'numeric',
    month = 'long',
    day = 'numeric',
    hour,
    minute,
    second,
    hour12 = true,
    weekday,
    era,
    timeZoneName,
  } = options;

  try {
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) {
      throw new Error('Invalid date');
    }

    const formatOptions: Intl.DateTimeFormatOptions = {
      year,
      month,
      day,
      hour12,
    };

    if (hour) formatOptions.hour = hour;
    if (minute) formatOptions.minute = minute;
    if (second) formatOptions.second = second;
    if (weekday) formatOptions.weekday = weekday;
    if (era) formatOptions.era = era;
    if (timeZoneName) formatOptions.timeZoneName = timeZoneName;

    return new Intl.DateTimeFormat(locale, {
      ...formatOptions,
      timeZone,
    }).format(dateObj);
  } catch (error) {
    console.warn('Date formatting error:', error);
    return new Date(date).toString();
  }
}

// Relative time formatting
export function formatRelativeTime(
  date: Date | string | number,
  locale: string = 'en-US',
  options: {
    numeric?: 'always' | 'auto';
    style?: 'long' | 'short' | 'narrow';
  } = {}
): string {
  const { numeric = 'auto', style = 'long' } = options;

  try {
    const dateObj = new Date(date);
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);

    const rtf = new Intl.RelativeTimeFormat(locale, { numeric, style });

    if (Math.abs(diffInSeconds) < 60) {
      return rtf.format(diffInSeconds, 'second');
    } else if (Math.abs(diffInSeconds) < 3600) {
      return rtf.format(Math.floor(diffInSeconds / 60), 'minute');
    } else if (Math.abs(diffInSeconds) < 86400) {
      return rtf.format(Math.floor(diffInSeconds / 3600), 'hour');
    } else if (Math.abs(diffInSeconds) < 2592000) {
      return rtf.format(Math.floor(diffInSeconds / 86400), 'day');
    } else if (Math.abs(diffInSeconds) < 31536000) {
      return rtf.format(Math.floor(diffInSeconds / 2592000), 'month');
    } else {
      return rtf.format(Math.floor(diffInSeconds / 31536000), 'year');
    }
  } catch (error) {
    console.warn('Relative time formatting error:', error);
    return formatDate(date);
  }
}

// File size formatting
export function formatFileSize(
  bytes: number,
  options: FileSizeFormatOptions = {}
): string {
  const { locale = 'en-US', binary = false, precision = 1 } = options;

  if (bytes === 0) return '0 Bytes';

  const k = binary ? 1024 : 1000;
  const sizes = binary
    ? ['Bytes', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB']
    : ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / Math.pow(k, i);

  return `${value.toFixed(precision)} ${sizes[i]}`;
}

// Text formatting
export function formatText(
  text: string,
  options: TextFormatOptions = {}
): string {
  const {
    maxLength,
    ellipsis = '...',
    preserveWords = true,
    case: textCase,
  } = options;

  let formattedText = text;

  // Apply case transformation
  if (textCase) {
    switch (textCase) {
      case 'lower':
        formattedText = formattedText.toLowerCase();
        break;
      case 'upper':
        formattedText = formattedText.toUpperCase();
        break;
      case 'capitalize':
        formattedText = formattedText.charAt(0).toUpperCase() + formattedText.slice(1).toLowerCase();
        break;
      case 'title':
        formattedText = formattedText.replace(/\w\S*/g, (txt) =>
          txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
        );
        break;
    }
  }

  // Apply length limit
  if (maxLength && formattedText.length > maxLength) {
    if (preserveWords) {
      const truncated = formattedText.substring(0, maxLength);
      const lastSpaceIndex = truncated.lastIndexOf(' ');
      if (lastSpaceIndex > 0) {
        formattedText = truncated.substring(0, lastSpaceIndex) + ellipsis;
      } else {
        formattedText = truncated + ellipsis;
      }
    } else {
      formattedText = formattedText.substring(0, maxLength) + ellipsis;
    }
  }

  return formattedText;
}

// Phone number formatting
export function formatPhoneNumber(
  phoneNumber: string,
  locale: string = 'en-US'
): string {
  try {
    // Remove all non-digit characters
    const digits = phoneNumber.replace(/\D/g, '');
    
    // Format based on locale
    switch (locale) {
      case 'en-US':
        if (digits.length === 10) {
          return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
        } else if (digits.length === 11 && digits[0] === '1') {
          return `+1 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7)}`;
        }
        break;
      case 'en-GB':
        if (digits.length === 11) {
          return `${digits.slice(0, 5)} ${digits.slice(5)}`;
        }
        break;
      default:
        return phoneNumber;
    }
    
    return phoneNumber;
  } catch (error) {
    console.warn('Phone number formatting error:', error);
    return phoneNumber;
  }
}

// Email formatting
export function formatEmail(email: string): string {
  try {
    const [localPart, domain] = email.split('@');
    if (!localPart || !domain) {
      return email;
    }
    
    // Truncate local part if too long
    const truncatedLocal = localPart.length > 20 
      ? localPart.substring(0, 17) + '...' 
      : localPart;
    
    return `${truncatedLocal}@${domain}`;
  } catch (error) {
    console.warn('Email formatting error:', error);
    return email;
  }
}

// URL formatting
export function formatUrl(url: string, maxLength: number = 50): string {
  try {
    if (url.length <= maxLength) {
      return url;
    }
    
    const urlObj = new URL(url);
    const protocol = urlObj.protocol;
    const hostname = urlObj.hostname;
    const pathname = urlObj.pathname;
    
    const availableLength = maxLength - protocol.length - 3; // 3 for '://'
    
    if (hostname.length > availableLength) {
      return `${protocol}//${hostname.substring(0, availableLength - 3)}...`;
    }
    
    const remainingLength = availableLength - hostname.length;
    if (pathname.length > remainingLength) {
      return `${protocol}//${hostname}${pathname.substring(0, remainingLength - 3)}...`;
    }
    
    return url;
  } catch (error) {
    console.warn('URL formatting error:', error);
    return url.length > maxLength ? url.substring(0, maxLength - 3) + '...' : url;
  }
}

// Address formatting
export function formatAddress(address: {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
}, locale: string = 'en-US'): string {
  const parts: string[] = [];
  
  if (address.street) parts.push(address.street);
  if (address.city) parts.push(address.city);
  if (address.state) parts.push(address.state);
  if (address.zipCode) parts.push(address.zipCode);
  if (address.country) parts.push(address.country);
  
  return parts.join(', ');
}

// List formatting
export function formatList(
  items: string[],
  options: {
    conjunction?: 'and' | 'or';
    locale?: string;
    style?: 'long' | 'short' | 'narrow';
  } = {}
): string {
  const { conjunction = 'and', locale = 'en-US', style = 'long' } = options;
  
  if (items.length === 0) return '';
  if (items.length === 1) return items[0];
  if (items.length === 2) return `${items[0]} ${conjunction} ${items[1]}`;
  
  try {
    const listFormat = new Intl.ListFormat(locale, {
      style,
      type: conjunction === 'and' ? 'conjunction' : 'disjunction',
    });
    
    return listFormat.format(items);
  } catch (error) {
    console.warn('List formatting error:', error);
    const lastItem = items.pop();
    return `${items.join(', ')}, ${conjunction} ${lastItem}`;
  }
}

// Plural formatting
export function formatPlural(
  count: number,
  singular: string,
  plural: string,
  locale: string = 'en-US'
): string {
  try {
    const pluralRules = new Intl.PluralRules(locale);
    const rule = pluralRules.select(count);
    
    switch (rule) {
      case 'one':
        return `${count} ${singular}`;
      default:
        return `${count} ${plural}`;
    }
  } catch (error) {
    console.warn('Plural formatting error:', error);
    return count === 1 ? `${count} ${singular}` : `${count} ${plural}`;
  }
}

// Duration formatting
export function formatDuration(
  milliseconds: number,
  options: {
    locale?: string;
    style?: 'long' | 'short' | 'narrow' | 'digital';
    units?: ('year' | 'month' | 'week' | 'day' | 'hour' | 'minute' | 'second')[];
  } = {}
): string {
  const { locale = 'en-US', style = 'long', units } = options;
  
  if (style === 'digital') {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) {
      return `${days}d ${hours % 24}h ${minutes % 60}m`;
    } else if (hours > 0) {
      return `${hours}h ${minutes % 60}m ${seconds % 60}s`;
    } else if (minutes > 0) {
      return `${minutes}m ${seconds % 60}s`;
    } else {
      return `${seconds}s`;
    }
  }
  
  try {
    const duration = new Intl.DurationFormat(locale, { style });
    return duration.format({
      years: Math.floor(milliseconds / (365 * 24 * 60 * 60 * 1000)),
      months: Math.floor((milliseconds % (365 * 24 * 60 * 60 * 1000)) / (30 * 24 * 60 * 60 * 1000)),
      weeks: Math.floor((milliseconds % (30 * 24 * 60 * 60 * 1000)) / (7 * 24 * 60 * 60 * 1000)),
      days: Math.floor((milliseconds % (7 * 24 * 60 * 60 * 1000)) / (24 * 60 * 60 * 1000)),
      hours: Math.floor((milliseconds % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000)),
      minutes: Math.floor((milliseconds % (60 * 60 * 1000)) / (60 * 1000)),
      seconds: Math.floor((milliseconds % (60 * 1000)) / 1000),
    });
  } catch (error) {
    console.warn('Duration formatting error:', error);
    return formatDuration(milliseconds, { ...options, style: 'digital' });
  }
}

// Temperature formatting
export function formatTemperature(
  celsius: number,
  unit: 'celsius' | 'fahrenheit' | 'kelvin' = 'celsius',
  locale: string = 'en-US'
): string {
  let value: number;
  let unitSymbol: string;
  
  switch (unit) {
    case 'celsius':
      value = celsius;
      unitSymbol = '°C';
      break;
    case 'fahrenheit':
      value = (celsius * 9/5) + 32;
      unitSymbol = '°F';
      break;
    case 'kelvin':
      value = celsius + 273.15;
      unitSymbol = 'K';
      break;
  }
  
  return `${formatNumber(value, { locale, maximumFractionDigits: 1 })}${unitSymbol}`;
}

// Formatters are already exported individually above
