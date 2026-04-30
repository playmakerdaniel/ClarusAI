from django.core.exceptions import ObjectDoesNotExist
from api.models import UserPreference
from api.serializers import UserPreferenceSerializer

def get_or_create_preferences(user) -> UserPreference:
    prefs, _ = UserPreference.objects.get_or_create(user=user)
    return prefs

def update_preferences(prefs: UserPreference, data) -> UserPreference:
    serializer = UserPreferenceSerializer(prefs, data=data, partial=True)
    serializer.is_valid(raise_exception=True)
    return serializer.save()