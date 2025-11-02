export function generateRandomId() {
    const characters = ["2", "4", "6", "8", "10", "a", "b", "c", "d"]
    const date = Math.trunc(Date.now() / 100000)
    let uniqueId = `${date.toString()}-`;

    for (let i = 0; i < characters.length; i++) {
        uniqueId += characters[Math.trunc(Math.random() * characters.length)]
    }
    return uniqueId
}


export function formatDate(milliseconds) {
    const date = new Date(milliseconds);
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear().toString().slice(-2);
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${day}/${month}/${year} ${hours}:${minutes}`;
};