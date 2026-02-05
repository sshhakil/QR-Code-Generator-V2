const profileData = {
    name: name.value,
    designation: designation.value,
    company: company.value,
    phone: phone.value,
    address: address.value,
    validity: validity.value
};

const encoded = btoa(JSON.stringify(profileData));
const profileURL = `https://yourdomain.com/profile.html?data=${encoded}`;
