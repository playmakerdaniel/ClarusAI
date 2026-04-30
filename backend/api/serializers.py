from rest_framework import serializers
from api.models import Stock, User, UserPreference, UserStock
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class StockSerializer(serializers.ModelSerializer):
    class Meta:
        model = Stock
        fields = "__all__"


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "email", "name"]


class UserCreateSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ["email", "name", "password"]

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class UserUpdateSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["name"]


class EmailTokenObtainPairSerializer(TokenObtainPairSerializer):
    username_field = "email"


class UserPreferenceSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserPreference
        exclude = ['user']


class UserStockSerializer(serializers.ModelSerializer):
    symbol = serializers.CharField(source='stock.symbol', read_only=True)
    name = serializers.CharField(source='stock.name', read_only=True)

    class Meta:
        model = UserStock
        fields = ['id', 'symbol', 'name', 'added_at', 'notes', 'target_price']
        read_only_fields = ['id', 'added_at', 'symbol', 'name']