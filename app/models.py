from django.db import models

class ChatMessage(models.Model):
    user_message = models.TextField()
    bot_response  = models.TextField()
    created_at    = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user_message[:40]} — {self.created_at:%Y-%m-%d %H:%M}"
