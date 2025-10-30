from django.shortcuts import render
from django.http import HttpResponse, JsonResponse
from django.db import IntegrityError
from django.contrib.auth.hashers import make_password, check_password
from django.views.decorators.csrf import csrf_exempt
from .models import Member
import json

def members(request):
    return HttpResponse("Hello world!")
    
@csrf_exempt  # NOTE: For development only. Replace with proper CSRF handling when wiring frontend.
def signin(request):
    if(request.method == 'POST'):
        try:
            if request.META.get('CONTENT_TYPE', '').startswith('application/json'):
                payload = json.loads(request.body.decode('utf-8') or '{}')
            else:
                payload = request.POST
        except json.JSONDecodeError:
            return JsonResponse({"message": "Invalid JSON payload"}, status=400)
        email = (payload.get('email') or '').strip().lower()
        password = (payload.get('password') or '')
        # Handle signin logic here
        if not email or not password:
            return JsonResponse({"message": "email and password are required"}, status=400)
        # Authentication logic would go here
        member = Member.objects.filter(email=email).first()
        if member is None:
            return JsonResponse({"message": "Invalid email or password"}, status=401)
        if not member.is_active:
            return JsonResponse({"message": "Account is inactive"}, status=403)
        # Compare submitted password with stored hash
        if not check_password(password, member.password):
            return JsonResponse({"message": "Invalid email or password"}, status=401)
        # Successful authentication
        return JsonResponse({"message": "Signin successful"}, status=200)
    return HttpResponse("Signin page")

@csrf_exempt  # NOTE: For development only. Replace with proper CSRF handling when wiring frontend.
def signup(request):
    if request.method == 'POST':
        # Parse JSON body if present; otherwise fall back to form-encoded
        try:
            if request.META.get('CONTENT_TYPE', '').startswith('application/json'):
                payload = json.loads(request.body.decode('utf-8') or '{}')
            else:
                payload = request.POST
        except json.JSONDecodeError:
            return JsonResponse({"message": "Invalid JSON payload"}, status=400)

        # Support both camelCase and snake/casual keys from clients
        fullname = (payload.get('fullName') or payload.get('fullname') or '').strip()
        email = (payload.get('email') or '').strip().lower()
        password = (payload.get('password') or '')

        # Basic validation
        if not fullname or not email or not password:
            return JsonResponse({"message": "fullname, email, and password are required"}, status=400)

        if len(password) < 8:
            return JsonResponse({"message": "Password must be at least 8 characters"}, status=400)

        try:
            # Hash password before storing
            hashed = make_password(password)
            member = Member(fullName=fullname, email=email, password=hashed)
            member.save()
        except IntegrityError:
            # Likely unique email violation
            return JsonResponse({"message": "An account with this email already exists"}, status=409)

        return JsonResponse({
            "message": "Account created successfully",
            "member": {"id": member.id, "fullName": member.fullName, "email": member.email}
        }, status=201)

    # For GET or other methods, show a simple message (or render a template if desired)
    return HttpResponse("Signup page")

def dashboard(request):
    if(request.method == 'POST'):
        # Handle dashboard logic here
        pass
    return HttpResponse("Dashboard page")