function handleCredentialResponse(response) {
    if (response.credential) {
        try {
            const data = jwt_decode(response.credential);
            console.log("Logged in user:", data);
            alert(`Hello ${data.name}, your email is ${data.email}`);
            
            // You can now send the token to your backend or use the user info
            // document.getElementById('g_id_onload').style.display = 'none'; // Optional: hide login config
            
        } catch (error) {
            console.error("Error decoding token:", error);
            alert("Failed to sign in. Please try again.");
        }
    } else {
        console.error("No credential received from Google.");
    }
}
