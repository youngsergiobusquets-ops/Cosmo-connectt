// Notification Service
class NotificationService {
    static async sendNotification(userId, title, message, type = 'info') {
        try {
            const { error } = await supabase
                .from('notifications')
                .insert([{
                    user_id: userId,
                    title,
                    message,
                    type,
                    created_at: new Date().toISOString()
                }]);
            if (error) throw error;
        } catch (error) {
            console.error('Notification error:', error);
        }
    }

    static async getNotifications(userId) {
        try {
            const { data, error } = await supabase
                .from('notifications')
                .select('*')
                .eq('user_id', userId)
                .order('created_at', { ascending: false });
            if (error) throw error;
            return data;
        } catch (error) {
            console.error('Get notifications error:', error);
            return [];
        }
    }

    static async markAsRead(notificationId) {
        try {
            const { error } = await supabase
                .from('notifications')
                .update({ read: true })
                .eq('id', notificationId);
            if (error) throw error;
        } catch (error) {
            console.error('Mark as read error:', error);
        }
    }

    static async deleteNotification(notificationId) {
        try {
            const { error } = await supabase
                .from('notifications')
                .delete()
                .eq('id', notificationId);
            if (error) throw error;
        } catch (error) {
            console.error('Delete notification error:', error);
        }
    }
}
