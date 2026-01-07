// CSS classes for JSON syntax highlighting
export const JSON_SYNTAX_CLASSES = {
  string: 'json-string',
  number: 'json-number',
  boolean: 'json-boolean',
  null: 'json-null',
  key: 'json-key',
  punctuation: 'json-punctuation',
};

export function formatJson(json: string): string {
  try {
    const parsed = JSON.parse(json);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return json; // Return original if invalid
  }
}

export function validateJson(json: string): { valid: boolean; error?: string } {
  try {
    JSON.parse(json);
    return { valid: true };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : 'Invalid JSON',
    };
  }
}

export function highlightJson(json: string): string {
  try {
    // First, format the JSON
    const formatted = formatJson(json);

    // Escape HTML entities
    const escaped = formatted
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // Add syntax highlighting with regex
    let highlighted = escaped;

    // Strings (values)
    highlighted = highlighted.replace(
      /:"([^"]*)"/g,
      `:<span class="${JSON_SYNTAX_CLASSES.string}">"$1"</span>`
    );

    // Numbers
    highlighted = highlighted.replace(
      /:\s*(\d+\.?\d*)/g,
      `: <span class="${JSON_SYNTAX_CLASSES.number}">$1</span>`
    );

    // Booleans and null
    highlighted = highlighted.replace(
      /:\s*(true|false)/g,
      `: <span class="${JSON_SYNTAX_CLASSES.boolean}">$1</span>`
    );
    highlighted = highlighted.replace(
      /:\s*(null)/g,
      `: <span class="${JSON_SYNTAX_CLASSES.null}">$1</span>`
    );

    // Keys (property names)
    highlighted = highlighted.replace(
      /"([^"]+)":/g,
      `<span class="${JSON_SYNTAX_CLASSES.key}">"$1"</span>:`
    );

    return highlighted;
  } catch {
    // If highlighting fails, return escaped JSON
    return json
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
}

export function prettifyJson(json: string): string {
  try {
    const parsed = JSON.parse(json);
    return JSON.stringify(parsed, null, 2);
  } catch {
    return json;
  }
}

export function minifyJson(json: string): string {
  try {
    const parsed = JSON.parse(json);
    return JSON.stringify(parsed);
  } catch {
    return json;
  }
}
