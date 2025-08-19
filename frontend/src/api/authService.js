export const authService = {
    user: null,

    async login(email, password) {
        const res = await fetch(`http://localhost:8080/api/users/exists/${email}`);
        const exists = await res.json();
        if (exists) {
            this.user = { email }; // שמירה במצב של השירות
            return true;
        }
        return false;
    },

    async register(email, password, name) {
        const res = await fetch("http://localhost:8080/api/users", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, name }),
        });
        if (res.ok) {
            this.user = { email }; // שמירה במצב של השירות
            return true;
        }
        return false;
    },

    logout() {
        this.user = null; // ניתוק המשתמש
    },

    getUser() {
        return this.user; // החזרת מצב המשתמש
    }
};