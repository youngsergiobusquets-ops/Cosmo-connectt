// Authentication Management
class Auth {
    static async register(email, password, role, fullName) {
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    data: { role, fullName }
                }
            });
            if (error) throw error;
            
            // Create user profile
            await this.createProfile(data.user.id, email, role, fullName);
            showToast('Registration successful! Please check your email.', 'success');
            return data.user;
        } catch (error) {
            showToast(error.message, 'error');
            throw error;
        }
    }

    static async login(email, password) {
        try {
            const { data, error } = await supabase.auth.signInWithPassword({
                email,
                password
            });
            if (error) throw error;
            storage.set('user', data.user);
            showToast('Logged in successfully!', 'success');
            return data.user;
        } catch (error) {
            showToast(error.message, 'error');
            throw error;
        }
    }

    static async logout() {
        try {
            await supabase.auth.signOut();
            storage.clear();
            showToast('Logged out successfully', 'success');
        } catch (error) {
            showToast(error.message, 'error');
        }
    }

    static async getCurrentUser() {
        const { data: { user } } = await supabase.auth.getUser();
        return user;
    }

    static async createProfile(userId, email, role, fullName) {
        const { error } = await supabase
            .from('users')
            .insert([{
                id: userId,
                email,
                role,
                full_name: fullName,
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
    }

    static async getProfile(userId) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single();
        if (error) throw error;
        return data;
    }

    static async updateProfile(userId, updates) {
        const { error } = await supabase
            .from('users')
            .update(updates)
            .eq('id', userId);
        if (error) throw error;
    }
}

// Check authentication state on load
async function checkAuthState() {
    const user = await Auth.getCurrentUser();
    if (user) {
        storage.set('user', user);
        const profile = await Auth.getProfile(user.id);
        storage.set('profile', profile);
        return { user, profile };
    }
    return null;
}