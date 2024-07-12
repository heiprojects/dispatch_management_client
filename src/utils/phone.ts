
export const isLebaneseMobileNumber = (phoneNumber: string): boolean => {
    // Define the regex pattern for Lebanese mobile numbers
    const pattern = /^(03|70|71|76|78|79)-?\d{6}$/;

    // Test if the phone number matches the pattern
    return pattern.test(phoneNumber);
}
