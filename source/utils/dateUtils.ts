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
const formatDate2 = (dateString: string): string => {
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

//  get date in required 25 March, 2023 08:30 PM
const getRequiredDateTimeFormat = (dateString: string): string => {
    const date = new Date(dateString);    
    // Options for formatting the date
    const dateOptions: Intl.DateTimeFormatOptions = {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
    };

    // Options for formatting the time
    const timeOptions: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
    };

    // Format date and time separately
    const formattedDate = date.toLocaleDateString('en-US', dateOptions);
    const formattedTime = date.toLocaleTimeString('en-US', timeOptions);

    // Combine date and time without "at"
    return `${formattedDate} ${formattedTime}`;
};
function getRequiredDateFormat(inputDateString: string): string {
    // Create a Date object from the input string
    const date = new Date(inputDateString);
    // Define an array of month names
    const monthNames: string[] = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun", 
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];    
    // Extract day, month, and year
    const day: number = date.getUTCDate(); // Get the day
    const month: string = monthNames[date.getUTCMonth()]; // Get the month name
    const year: number = date.getUTCFullYear(); // Get the year
    // Return the formatted date string
    return `${day} ${month}, ${year}`;
}

// get date in required   25 March, 2023
function formatDate(date: Date): string {
    console.log("date is ",date);
    
    const day = date?.getDate()?.toString()?.padStart(2, '0');
    const month = date?.toLocaleString('en-US', { month: 'short' });
    const year = date?.getFullYear();
    return `${day} ${month}, ${year}`;
}

// const getRequiredDateRange = (value: string): string => {
//     const today = new Date();
//     let startDate: Date;
//     let endDate: Date;

//     switch (value) {
//         case 'Today':
//             startDate = new Date(today);
//             return `${formatDate(startDate)}`;

//         case 'This Week':
//             const firstDayOfWeek = new Date(today);
//             firstDayOfWeek.setDate(today.getDate() - today.getDay() + 1);
            
//             const lastDayOfWeek = new Date(today);
//             lastDayOfWeek.setDate(today.getDate() + (7 - today.getDay()));
            
//             return `${formatDate(firstDayOfWeek)} - ${formatDate(lastDayOfWeek)}`;

//         case 'Next Week':
//             const firstDayOfNextWeek = new Date(today);
//             firstDayOfNextWeek.setDate(today.getDate() + (8 - today.getDay()));

//             const lastDayOfNextWeek = new Date(today);
//             lastDayOfNextWeek.setDate(today.getDate() + (14 - today.getDay()));

//             return `${formatDate(firstDayOfNextWeek)} - ${formatDate(lastDayOfNextWeek)}`;

//         case 'This Month':
//             startDate = new Date(today.getFullYear(), today.getMonth(), 1);
//             endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
//             return `${formatDate(startDate)} - ${formatDate(endDate)}`;

//         default:
//             throw new Error('Invalid value provided');
//     }
// };






// Define arrays for weekdays and months
const getRequiredDateRange = (value: string): { dateRange: string, dueFrom: number, dueTo: number } => {
    const today = new Date();
    let startDate: Date;
    let endDate: Date;

    switch (value) {
        case 'Today':
            startDate = new Date(today);
            return {
                dateRange: `${formatDate(startDate)}`,
                dueFrom: startDate.getTime(),
                dueTo: startDate.getTime(),
            };

        case 'This Week':
            const firstDayOfWeek = new Date(today);
            firstDayOfWeek.setDate(today.getDate() - today.getDay() + 1);
            
            const lastDayOfWeek = new Date(today);
            lastDayOfWeek.setDate(today.getDate() + (7 - today.getDay()));
            
            return {
                dateRange: `${formatDate(firstDayOfWeek)} - ${formatDate(lastDayOfWeek)}`,
                dueFrom: firstDayOfWeek.getTime(),
                dueTo: lastDayOfWeek.getTime(),
            };

        case 'Next Week':
            const firstDayOfNextWeek = new Date(today);
            firstDayOfNextWeek.setDate(today.getDate() + (8 - today.getDay()));
            
            const lastDayOfNextWeek = new Date(firstDayOfNextWeek);
            lastDayOfNextWeek.setDate(firstDayOfNextWeek.getDate() + 6);
            
            return {
                dateRange: `${formatDate(firstDayOfNextWeek)} - ${formatDate(lastDayOfNextWeek)}`,
                dueFrom: firstDayOfNextWeek.getTime(),
                dueTo: lastDayOfNextWeek.getTime(),
            };

        case 'This Month':
            startDate = new Date(today.getFullYear(), today.getMonth(), 1);
            endDate = new Date(today.getFullYear(), today.getMonth() + 1, 0);
            return {
                dateRange: `${formatDate(startDate)} - ${formatDate(endDate)}`,
                dueFrom: startDate.getTime(),
                dueTo: endDate.getTime(),
            };

        default:
            throw new Error('Invalid value provided');
    }
};
const weekDays: string[] = ["S", "M", "T", "W", "T", "F", "S"];
const months: string[] = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Exporting all the functions and constants
export default {
    getParsedDate,
    formatDate,
    formatDate1,
    formatDate2,
    formatDate4,
    formatDate5,
    getMilliSecondsFromDate,
    getRequiredDateTimeFormat,
    getRequiredDateFormat,
    weekDays,
    getRequiredDateRange,
    months
};

