
export const isValidLebanesePhoneNumber = (phoneNumber: string): boolean => {
    // Define the regex pattern for Lebanese mobile numbers
    const pattern = /^(03|70|71|76|78|79)-?\d{6}$/;

    // Test if the phone number matches the pattern
    return pattern.test(phoneNumber);
}

export const isValidPhoneNumber = (phoneNumber: string): boolean => {
    // Define the regex pattern for a local phone number (4 to 14 digits)
    const pattern = /^\d{4,14}$/;

    // Test if the phone number matches the pattern
    return pattern.test(phoneNumber);
};