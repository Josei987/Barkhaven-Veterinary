// Returns the logged-in user, or null if nobody is logged in. Never redirects.
async function getCurrentUser() {
    try {
        const response = await fetch("/api/auth/me"); // the session cookie is sent automatically
        return response.ok ? await response.json() : null;
    } catch (error) {
        return null;
    }
}

// Gate for protected pages: pass the link to redirect to when not logged in.
async function loginRequest(redirectTo) {
    const user = await getCurrentUser();
    if (!user) {
        window.location.href = redirectTo;
        return null;
    }
    return user;
}
