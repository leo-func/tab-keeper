export function formatPrice(value: number) {
    return value.toLocaleString("pt-Br", {minimumFractionDigits: 2})
}