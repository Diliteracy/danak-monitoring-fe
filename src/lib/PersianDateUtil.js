import PersianDigitUtil from "./PersianDigitUtil";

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
            "hours": PersianDigitUtil.parsifyDigits(dateObject.getUTCHours()),
            "minutes": PersianDigitUtil.parsifyDigits(dateObject.getUTCMinutes()),
            "seconds": PersianDigitUtil.parsifyDigits(dateObject.getUTCSeconds())
        };
    }

    getDateFormat(uDate, option) {
        return new Intl.DateTimeFormat('fa-IR', option).format(uDate);
    }
}

export default new PersianDateUtil();
