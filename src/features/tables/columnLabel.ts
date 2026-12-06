export const columnLabelMaxLength = 20

export function normalizeColumnLabel(label: string) {
    return Array.from(label.replace(/\s/g, '')).slice(0, columnLabelMaxLength).join('')
}
