// Images Upload Service using Supabase Storage
class ImageUpload {
    static async uploadImage(file, bucket = 'provider-images') {
        try {
            const fileExt = file.name.split('.').pop();
            const fileName = `${Date.now()}.${fileExt}`;
            const filePath = `${bucket}/${fileName}`;

            const { data, error } = await supabase.storage
                .from(bucket)
                .upload(filePath, file);

            if (error) throw error;

            const { data: { publicUrl } } = supabase.storage
                .from(bucket)
                .getPublicUrl(filePath);

            return publicUrl;
        } catch (error) {
            showToast(`Image upload failed: ${error.message}`, 'error');
            throw error;
        }
    }

    static async uploadProviderLogo(file, providerId) {
        try {
            const url = await this.uploadImage(file, 'provider-logos');
            await DB.updateProvider(providerId, { logo_url: url });
            return url;
        } catch (error) {
            showToast('Logo upload failed', 'error');
            throw error;
        }
    }

    static async uploadCoverImage(file, providerId) {
        try {
            const url = await this.uploadImage(file, 'provider-covers');
            await DB.updateProvider(providerId, { cover_image_url: url });
            return url;
        } catch (error) {
            showToast('Cover image upload failed', 'error');
            throw error;
        }
    }

    static async uploadPortfolioImage(file, providerId) {
        try {
            const url = await this.uploadImage(file, 'portfolio');
            return url;
        } catch (error) {
            showToast('Portfolio image upload failed', 'error');
            throw error;
        }
    }

    static async uploadJobImage(file) {
        try {
            const url = await this.uploadImage(file, 'job-images');
            return url;
        } catch (error) {
            showToast('Job image upload failed', 'error');
            throw error;
        }
    }
}
