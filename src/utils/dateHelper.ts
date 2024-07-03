const dateHelper = {
    getFormattedDate(date: Date): string {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Months are 0 based so we add 1
        const day = date.getDate().toString().padStart(2, '0');

        const hour = date.getHours().toString().padStart(2, '0');
        const minute = date.getMinutes().toString().padStart(2, '0');
        const second = date.getSeconds().toString().padStart(2, '0');

        return `${year}-${month}-${day} ${hour}:${minute}:${second}`;
    },
    getCurrentDate() {
        const currentDate = new Date();
        return dateHelper.getFormattedDate((currentDate))
    }
}
export default dateHelper