// Database Operations
class DB {
    // Provider Operations
    static async createProvider(userId, data) {
        const { error } = await supabase
            .from('providers')
            .insert([{
                user_id: userId,
                business_name: data.businessName,
                category: data.category,
                phone: formatPhone(data.phone),
                email: data.email,
                description: data.description,
                location: data.location,
                suburb: data.suburb,
                logo_url: data.logoUrl,
                cover_image_url: data.coverImageUrl,
                verified: false,
                approved: false,
                rating: 0,
                reviews_count: 0,
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
        showToast('Provider profile created successfully!', 'success');
    }

    static async updateProvider(providerId, updates) {
        const { error } = await supabase
            .from('providers')
            .update(updates)
            .eq('id', providerId);
        if (error) throw error;
    }

    static async getProvider(providerId) {
        const { data, error } = await supabase
            .from('providers')
            .select('*')
            .eq('id', providerId)
            .single();
        if (error) throw error;
        return data;
    }

    static async getProviderByUserId(userId) {
        const { data, error } = await supabase
            .from('providers')
            .select('*')
            .eq('user_id', userId)
            .single();
        if (error) throw error;
        return data;
    }

    static async searchProviders(filters = {}) {
        let query = supabase.from('providers').select('*').eq('approved', true);
        
        if (filters.category) query = query.eq('category', filters.category);
        if (filters.suburb) query = query.eq('suburb', filters.suburb);
        if (filters.verified) query = query.eq('verified', true);
        if (filters.minRating) query = query.gte('rating', filters.minRating);
        if (filters.search) {
            query = query.or(`business_name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
        }
        
        const { data, error } = await query.order('rating', { ascending: false });
        if (error) throw error;
        return data;
    }

    // Service Operations
    static async addService(providerId, serviceData) {
        const { error } = await supabase
            .from('services')
            .insert([{
                provider_id: providerId,
                name: serviceData.name,
                description: serviceData.description,
                price_range: serviceData.priceRange,
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
    }

    static async getServices(providerId) {
        const { data, error } = await supabase
            .from('services')
            .select('*')
            .eq('provider_id', providerId);
        if (error) throw error;
        return data;
    }

    // Portfolio Operations
    static async uploadPortfolioImage(providerId, imageUrl, description) {
        const { error } = await supabase
            .from('portfolio')
            .insert([{
                provider_id: providerId,
                image_url: imageUrl,
                description: description,
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
    }

    static async getPortfolio(providerId) {
        const { data, error } = await supabase
            .from('portfolio')
            .select('*')
            .eq('provider_id', providerId)
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    }

    // Job Operations
    static async createJob(customerId, jobData) {
        const { error } = await supabase
            .from('jobs')
            .insert([{
                customer_id: customerId,
                title: jobData.title,
                description: jobData.description,
                category: jobData.category,
                suburb: jobData.suburb,
                budget: jobData.budget,
                image_url: jobData.imageUrl,
                status: 'open',
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
        showToast('Job posted successfully!', 'success');
    }

    static async getJobs(filters = {}) {
        let query = supabase.from('jobs').select('*').eq('status', 'open');
        
        if (filters.category) query = query.eq('category', filters.category);
        if (filters.suburb) query = query.eq('suburb', filters.suburb);
        
        const { data, error } = await query.order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    }

    static async updateJobStatus(jobId, status) {
        const { error } = await supabase
            .from('jobs')
            .update({ status })
            .eq('id', jobId);
        if (error) throw error;
    }

    // Quote Operations
    static async requestQuote(jobId, providerId, quoteData) {
        const { error } = await supabase
            .from('quotes')
            .insert([{
                job_id: jobId,
                provider_id: providerId,
                amount: quoteData.amount,
                description: quoteData.description,
                status: 'pending',
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
        showToast('Quote sent successfully!', 'success');
    }

    static async getQuotes(jobId) {
        const { data, error } = await supabase
            .from('quotes')
            .select('*, providers(business_name, phone)')
            .eq('job_id', jobId);
        if (error) throw error;
        return data;
    }

    // Review Operations
    static async addReview(providerId, customerId, rating, comment) {
        const { error } = await supabase
            .from('reviews')
            .insert([{
                provider_id: providerId,
                customer_id: customerId,
                rating,
                comment,
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
        showToast('Review posted successfully!', 'success');
    }

    static async getReviews(providerId) {
        const { data, error } = await supabase
            .from('reviews')
            .select('*, users(full_name)')
            .eq('provider_id', providerId)
            .order('created_at', { ascending: false });
        if (error) throw error;
        return data;
    }

    // Favorites Operations
    static async addFavorite(customerId, providerId) {
        const { error } = await supabase
            .from('favorites')
            .insert([{
                customer_id: customerId,
                provider_id: providerId,
                created_at: new Date().toISOString()
            }]);
        if (error) throw error;
    }

    static async removeFavorite(customerId, providerId) {
        const { error } = await supabase
            .from('favorites')
            .delete()
            .eq('customer_id', customerId)
            .eq('provider_id', providerId);
        if (error) throw error;
    }

    static async getFavorites(customerId) {
        const { data, error } = await supabase
            .from('favorites')
            .select('providers(*)')
            .eq('customer_id', customerId);
        if (error) throw error;
        return data;
    }
}
