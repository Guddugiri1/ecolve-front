export function capitalizeFirstLetter(str: string) {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
}


export function buildQueryString(params: Record<string, any>): string {
    // Ensure params is an object and has keys
    if (!params || typeof params !== 'object' || Object.keys(params).length === 0) {
      return '';
    }
  
    // Convert each key-value pair to a URL-encoded string
    const queryString = Object.keys(params)
      .map((key) => {
        const value = params[key];
        if (value === null || value === undefined) {
          return ''; // Skip null or undefined values
        }
        if (Array.isArray(value)) {
          // Encode array values
          return value.map((v) => `${encodeURIComponent(key)}=${encodeURIComponent(v)}`).join('&');
        }
        // Encode normal key-value pairs
        return `${encodeURIComponent(key)}=${encodeURIComponent(value)}`;
      })
      .filter((param) => param) // Remove any empty strings
      .join('&');
  
    // Prepend '?' if the query string is not empty
    return queryString ? `?${queryString}` : '';
  }
  

  export function formatPrice(
  value: number,
  options?: {
    locale?: string;
    currency?: string;
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
  }
): string {
  const {
    locale = 'en-IN', // Indian formatting by default
    currency = 'INR',
    minimumFractionDigits = 2,
    maximumFractionDigits = 2,
  } = options || {};

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits,
    maximumFractionDigits,
  }).format(value);
}


export function jsonToFormData(json: Record<string, any>): FormData {
  const formData = new FormData();

  for (const [key, value] of Object.entries(json)) {
    if (value instanceof File) {
      // Handle File objects directly
      formData.append(key, value);
    } else if (Array.isArray(value)) {
      // Handle arrays by appending each item
      value.forEach((item, index) => {
        if (typeof item === 'object' && item !== null) {
          // For nested objects in arrays, stringify or handle recursively
          formData.append(`${key}[${index}]`, JSON.stringify(item));
        } else {
          formData.append(`${key}[]`, item);
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      // Handle nested objects by stringifying
      formData.append(key, JSON.stringify(value));
    } else {
      // Handle primitive values (string, number, boolean, etc.)
      formData.append(key, value);
    }
  }

  return formData;
}