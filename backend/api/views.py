import bcrypt
from rest_framework.decorators import api_view, parser_classes
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.response import Response
from rest_framework import status
from .models import Register, Anonymous, AnonymousPost
from .serializers import RegisterSerializer, AnonymousPostSerializer


# ── POST /api/register ──────────────────────────────────────────────────────
@api_view(['POST'])
@parser_classes([MultiPartParser, FormParser])
def register(request):
    data = request.data
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return Response({'error': 'Username and password required'}, status=400)

    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

    profile_photo = None
    if 'profilePhoto' in request.FILES:
        file = request.FILES['profilePhoto']
        import os
        from django.conf import settings
        save_dir = os.path.join(settings.MEDIA_ROOT, 'user_picture')
        os.makedirs(save_dir, exist_ok=True)
        import time, random
        unique_name = f"{int(time.time()*1000)}-{random.randint(0,10**9)}{os.path.splitext(file.name)[1]}"
        save_path = os.path.join(save_dir, unique_name)
        with open(save_path, 'wb+') as dest:
            for chunk in file.chunks():
                dest.write(chunk)
        profile_photo = os.path.join('user_picture', unique_name)

    try:
        user = Register.objects.create(
            name=data.get('name'), email=data.get('email'),
            phone=data.get('phone'), dob=data.get('dob') or None,
            address=data.get('address'), extra1=data.get('extra1'),
            extra2=data.get('extra2'), profile_photo=profile_photo,
            username=username, password=hashed
        )
        return Response({'message': 'Registration successful', 'profilePhoto': profile_photo})
    except Exception as e:
        return Response({'error': str(e)}, status=500)


# ── POST /api/anonymous ──────────────────────────────────────────────────────
@api_view(['POST'])
def anonymous(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({'error': 'Username and password required'}, status=400)

    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()

    try:
        obj, created = Anonymous.objects.get_or_create(username=username,
                                                        defaults={'password': hashed})
        if not created:
            # ON DUPLICATE KEY UPDATE — same as your Node code
            obj.password = hashed
            obj.save()
        return Response({'message': 'Anonymous user saved'})
    except Exception as e:
        return Response({'error': str(e)}, status=500)


# ── POST /api/login ──────────────────────────────────────────────────────────
@api_view(['POST'])
def login(request):
    username = request.data.get('username')
    password = request.data.get('password')

    if not username or not password:
        return Response({'error': 'Username and password required'}, status=400)

    # Check register table first
    try:
        user = Register.objects.get(username=username)
        if bcrypt.checkpw(password.encode(), user.password.encode()):
            data = RegisterSerializer(user).data
            return Response({'userType': 'register', 'user': data})
        else:
            return Response({'error': 'Invalid credentials'}, status=401)
    except Register.DoesNotExist:
        pass

    # Then check anonymous table
    try:
        user = Anonymous.objects.get(username=username)
        if bcrypt.checkpw(password.encode(), user.password.encode()):
            return Response({'userType': 'anonymous',
                             'user': {'id': user.id, 'username': user.username}})
        else:
            return Response({'error': 'Invalid credentials'}, status=401)
    except Anonymous.DoesNotExist:
        return Response({'error': 'Invalid credentials'}, status=401)


# ── POST /api/anonymous-post ─────────────────────────────────────────────────
@api_view(['POST'])
def anonymous_post(request):
    data     = request.data
    title    = data.get('title')
    desc     = data.get('description')
    category = data.get('category')

    if not title or not desc or not category:
        return Response({'error': 'Title, description, and category are required.'}, status=400)

    anon_user = data.get('anonUser')
    if isinstance(anon_user, dict):
        anon_user = anon_user.get('username', 'Anonymous')
    anon_user = anon_user or 'Anonymous'

    try:
        post = AnonymousPost.objects.create(
            anonUser=anon_user, title=title,
            description=desc, category=category
        )
        serializer = AnonymousPostSerializer(post)
        return Response({'message': 'Post saved successfully',
                         'postId': post.id, 'post': serializer.data}, status=201)
    except Exception as e:
        return Response({'error': str(e)}, status=500)


# ── GET /api/users ────────────────────────────────────────────────────────────
@api_view(['GET'])
def users(request):
    all_users = Register.objects.all()
    result = []
    for u in all_users:
        dob = u.dob.strftime('%Y-%m-%d') if u.dob else 'N/A'
        address = u.address.strip() if u.address and u.address.strip() else 'Not mentioned'
        result.append({
            'id': u.id, 'name': u.name, 'email': u.email,
            'phone': u.phone, 'dob': dob, 'address': address,
            'extra1': u.extra1, 'extra2': u.extra2,
            'profile_photo': u.profile_photo, 'username': u.username,
        })
    return Response(result)