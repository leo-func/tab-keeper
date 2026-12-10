export function formatDate(date: string) {
    return new Date(date).toLocaleDateString("pt-Br", {
        hour: "2-digit",
        minute: "2-digit"
    })
}