from django.db import models
from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin
from .managers import UserManager
import uuid


class User(AbstractBaseUser, PermissionsMixin):
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)

    email = models.EmailField(unique=True)
    name = models.CharField(max_length=255)
    
    is_staff = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)

    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["name"]

    def __str__(self):
        return self.email



class Stock(models.Model):
    symbol = models.CharField(max_length=10, unique=True)
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    exchange = models.CharField(max_length=50)
    country = models.CharField(max_length=50)
    sector = models.CharField(max_length=100, blank=True)
    industry = models.CharField(max_length=100, blank=True)
    website = models.URLField(blank=True)
    beta = models.FloatField(null=True)

    def __str__(self):
        return self.symbol
    

class UserStock(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    stock = models.ForeignKey(Stock, on_delete=models.CASCADE)

    added_at = models.DateTimeField(auto_now_add=True)
    notes = models.TextField(blank=True)
    target_price = models.FloatField(null=True, blank=True)

    class Meta:
        unique_together = ('user', 'stock')

    def __str__(self):
        return f"{self.user.email} - {self.stock.symbol}"


class UserPreference(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    
    # UI
    dark_mode = models.BooleanField(default=True)

    # Strategy
    INVESTMENT_STYLE_CHOICES = [
        ('value', 'Value Investing'),
        ('growth', 'Growth Investing'),
        ('dividend', 'Dividend Investing'),
        ('trading', 'Short-term Trading'),
    ]
    investment_style = models.CharField(max_length=20, choices=INVESTMENT_STYLE_CHOICES, default='value')

    # Risk
    RISK_LEVEL_CHOICES = [
        ('low', 'Low Risk'),
        ('medium', 'Medium Risk'),
        ('high', 'High Risk'),
    ]
    risk_level = models.CharField(max_length=10, choices=RISK_LEVEL_CHOICES, default='medium')

    # Goals
    GOAL_CHOICES = [
        ('wealth', 'Long-term Wealth'),
        ('income', 'Passive Income'),
        ('short_term', 'Short-term Gains'),
        ('retirement', 'Retirement'),
    ]
    goal = models.CharField(max_length=20, choices=GOAL_CHOICES, default='wealth')

    # Time horizon
    TIME_HORIZON_CHOICES = [
        ('short', '0-6 months'),
        ('medium', '6-24 months'),
        ('long', '2+ years'),
    ]
    time_horizon = models.CharField(max_length=10, choices=TIME_HORIZON_CHOICES, default='long')

    # Experience
    EXPERIENCE_CHOICES = [
        ('beginner', 'Beginner'),
        ('intermediate', 'Intermediate'),
        ('advanced', 'Advanced'),
    ]
    experience_level = models.CharField(max_length=20, choices=EXPERIENCE_CHOICES, default='beginner')

    # Market
    MARKET_CHOICES = [
        ('us', 'US'),
        ('global', 'Global'),
    ]
    preferred_market = models.CharField(max_length=20, choices=MARKET_CHOICES, default='us')

    # AI personalization
    AI_STYLE_CHOICES = [
        ('concise', 'Concise'),
        ('detailed', 'Detailed'),
    ]
    ai_response_style = models.CharField(max_length=10, choices=AI_STYLE_CHOICES, default='concise')

    # Optional numeric prefs
    capital = models.FloatField(null=True, blank=True)

    def __str__(self):
        return f"{self.user.email} preferences"