class PersianDateUtil {
    getPersianDate(udate) {
        if (udate === null) {
            // Return all fields as zero
            return {
                "day": "۰۰",
                "month": "۰۰",
                "monthTitle": "",
                "year": "۰۰۰۰",
                "dayWeek": "",
                "hours": "۰۰",
                "minutes": "۰۰",
                "seconds": "۰۰"
            };
        }

        const dateObject = new Date(udate);
        return {
            "day": this.getDateFormat(dateObject, {"day": "2-digit"}),
            "month": this.getDateFormat(dateObject, {"month": "numeric"}),
            "monthTitle": this.getDateFormat(dateObject, {"month": "long"}),
            "year": this.getDateFormat(dateObject, {"year": "numeric"}),
            "dayWeek": this.getDateFormat(dateObject, {"weekday": "long"}),
            "hours": this.formatDigits(dateObject.getUTCHours()),
            "minutes": this.formatDigits(dateObject.getUTCMinutes()),
            "seconds": this.formatDigits(dateObject.getUTCSeconds())
        };
    }

    formatDigits(number) {
        const digits = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
        return String(number)
            .padStart(2, '0')
            .replace(/[0-9]/g, (digit) => digits[parseInt(digit)]);
    }

    getDateFormat(uDate, option) {
        return new Intl.DateTimeFormat('fa-IR', option).format(uDate);
    }
}

export default new PersianDateUtil();
