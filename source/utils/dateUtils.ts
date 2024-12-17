// get date in required format that is (Sep 14, 2023 1:27PM)
const getParsedDate1 = (inputDate: string): string => {
    const dateObj = new Date(inputDate);
    const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'short', day: 'numeric' };
    const formattedDate = dateObj.toLocaleDateString('en-US', options);
    const hours = dateObj.getHours() % 12 || 12;
    const minutes = dateObj.getMinutes().toString().padStart(2, '0');
    const amOrPm = dateObj.getHours() >= 12 ? 'PM' : 'AM';
    const formattedTime = `${hours}:${minutes}${amOrPm}`;
    const finalFormattedDate = `${formattedDate} ${formattedTime}`;
    console.log(finalFormattedDate);
    return finalFormattedDate;
};

// get date in required format that is (Sep 14, 2023 1:27PM)
const getParsedDate = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', options);
};

// get date in required 25/08/2023
const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1; // months are 0-indexed
    const year = date.getFullYear();

    return `${day < 10 ? '0' : ''}${day}/${month < 10 ? '0' : ''}${month}/${year}`;
}

// get date in required 25/08/2023  08:30 PM
const formatDate1 = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', options);
};

// get date in required   25 March, 2023
const formatDate2 = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
        day: '2-digit',
        month: 'long',
        // year: 'numeric' // Uncomment if you want to show the year
    };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', options);
};

//  get date in required 25 March, 2023 08:30 PM
const formatDate3 = (dateString: string): string => {
    const options: Intl.DateTimeFormatOptions = {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    };
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', options);
};

// get date in required 2023-05-22 17:00
const formatDate4 = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1; // months are 0-indexed
    const year = date.getFullYear();

    const hours = date.getHours() % 12 || 12;
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const formattedTime = `${hours}:${minutes}`;

    return `${year}-${month < 10 ? '0' : ''}${month}-${day < 10 ? '0' : ''}${day} ${formattedTime}`;
}

//get date in required  2023-05-22 17:00 PM
const formatDate5 = (dateString: string): string => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.getMonth() + 1; // months are 0-indexed
    const year = date.getFullYear();
    const hours = date.getHours() % 12 || 12;
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const amOrPm = date.getHours() >= 12 ? 'PM' : 'AM';
    const formattedTime = `${hours}:${minutes} ${amOrPm}`;

    return `${year}-${month < 10 ? '0' : ''}${month}-${day < 10 ? '0' : ''}${day} ${formattedTime}`;
};

const getMilliSecondsFromDate = (dateString: string): number => {
    const date = new Date(dateString); // Create a Date object from the string
    const milliseconds = date.getTime(); // Get milliseconds since epoch
    return milliseconds;
};

// Define arrays for weekdays and months
const weekDays: string[] = ["S", "M", "T", "W", "T", "F", "S"];
const months: string[] = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Exporting all the functions and constants
export default {
    getParsedDate,
    formatDate,
    formatDate1,
    formatDate2,
    formatDate3,
    formatDate4,
    formatDate5,
    getMilliSecondsFromDate,
    weekDays,
    months
};

