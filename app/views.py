from django.shortcuts import render
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.core.mail import send_mail
from django.conf import settings
from app.models import ChatMessage, ContactMessage
import json
import re
import os
import logging

logger = logging.getLogger(__name__)

def home(request):
    # Cache-busting version for the hero photo: derived from the file's last
    # modified time, so browsers/phones automatically refetch when it changes.
    try:
        photo_path = os.path.join(settings.BASE_DIR, 'static', 'img', 'achu.jpg')
        photo_version = int(os.path.getmtime(photo_path))
    except OSError:
        photo_version = 0
    return render(request, 'index.html', {'photo_version': photo_version})

def contact(request):
    if request.method == 'POST':
        try:
            data    = json.loads(request.body)
            name    = data.get('name', '').strip()
            email   = data.get('email', '').strip()
            message = data.get('message', '').strip()
            if name and email and message:
                # Save to database
                ContactMessage.objects.create(name=name, email=email, message=message)
                # Send email notification. Don't let an email failure break the
                # form for the visitor — log it instead so it can be debugged.
                try:
                    send_mail(
                        subject=f'Portfolio Contact: {name}',
                        message=f'Name: {name}\nEmail: {email}\n\nMessage:\n{message}',
                        from_email=None,
                        recipient_list=['eachudhan2003@gmail.com'],
                        fail_silently=False,
                    )
                except Exception:
                    logger.exception('Failed to send contact notification email')
                return JsonResponse({'status': 'ok', 'message': 'Message received!'})
            return JsonResponse({'status': 'error', 'message': 'All fields required.'}, status=400)
        except Exception:
            return JsonResponse({'status': 'error', 'message': 'Invalid request.'}, status=400)
    return JsonResponse({'status': 'error'}, status=405)


# ===== ACHUTHAN'S KNOWLEDGE BASE =====
KNOWLEDGE = {
    "name": "Achuthan E",
    "email": "eachudhan2003@gmail.com",
    "phone": "+91 9042147220",
    "linkedin": "https://www.linkedin.com/in/achuthan-e-2a30672a5/",
    "github": "https://github.com/achu-2003",
    "location": "Tirupattur, Tamil Nadu, India",
    "role": "Python / Django Developer & Backend Engineer",
    "summary": "Detail-oriented Python/Django Developer with 5 months of professional experience in developing and maintaining backend applications. Skilled in REST API development, authentication and authorization, database management, and performance optimization.",
    "experience": [
        {
            "title": "Full-Stack Developer",
            "company": "Cloudstier Solutions, Tirupathur",
            "duration": "January 2025 – Present",
            "points": [
                "Designed and developed a full-stack wellness booking platform for mobile and web users",
                "Built role-based authentication and authorization (Admin, Provider, User)",
                "Designed a scalable PostgreSQL database with 30+ tables",
                "Developed an appointment scheduling engine with conflict detection and timezone handling",
                "Integrated push notifications and automated email workflows",
                "Built admin dashboards for analytics, user management, and content moderation",
                "Implemented multi-language support (English & French)",
                "Collaborated with team members using Git and GitHub for version control"
            ]
        }
    ],
    "internship": "Python Internship at SIIT, Ambur in 2023 — gained hands-on experience in Python programming, OOP, and practical applications.",
    "education": [
        {
            "degree": "Bachelor of Engineering (B.E) — Computer Science and Engineering",
            "college": "P.S.V College of Engineering and Technology",
            "year": "2020 – 2024",
            "location": "Krishnagiri"
        },
        {
            "degree": "Higher Secondary",
            "college": "Government Higher Secondary School",
            "year": "2019 – 2020",
            "location": "Tirupattur"
        },
        {
            "degree": "Secondary School Leaving Certificate (SSLC)",
            "college": "Government Higher Secondary School",
            "year": "2016 – 2018",
            "location": "Tirupattur"
        }
    ],
    "skills": {
        "backend": ["Python (OOP)", "Django (MVT Architecture)", "Django REST Framework (DRF)", "RESTful API Development", "CRUD Operations", "Authentication & Authorization"],
        "database": ["MySQL", "PostgreSQL", "SQLite", "SQL (DDL, DML)", "Joins", "Subqueries", "Indexing", "GROUP BY", "Aggregate Functions"],
        "frontend": ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design", "DOM Manipulation", "Form Validation"],
        "tools": ["Git", "GitHub", "Docker", "Postman", "VS Code", "Basic Linux Commands"],
        "deployment": ["PythonAnywhere", "AWS EC2 basics"]
    },
    "projects": [
        {
            "name": "WandaRelax (Nurture Wellness)",
            "description": "A wellness service management platform for mobile and web users with real-time appointment booking.",
            "tech": ["React Native", "React.js", "Node.js", "Express", "PostgreSQL", "Firebase", "AWS S3"],
            "features": [
                "Cross-platform mobile app with real-time appointment booking",
                "Backend services for authentication, scheduling, notifications, and analytics",
                "Multi-language support",
                "Google Maps integration for location-based provider discovery",
                "Review and rating system for service providers",
                "Automated rescheduling workflows with approval system",
                "Role-based dashboards for users, businesses, and admins"
            ]
        },
        {
            "name": "Movie Review Platform",
            "description": "A full-stack Movie Review Application built with Django that allows users to browse, review, and rate movies.",
            "tech": ["Django", "Python", "HTML", "CSS", "Bootstrap", "JavaScript", "SQLite/PostgreSQL"],
            "features": [
                "User registration, login/logout, and profile management",
                "Authenticated users can submit and manage reviews",
                "Django built-in authentication system"
            ]
        }
    ],
    "courses": "Python Full Stack Development at QSpiders, Bangalore (July 2024 – January 2025)",
    "availability": "Achuthan is currently open to new job opportunities and freelance projects.",
    "strengths": "Clean code, REST API design, database optimization, problem solving, team collaboration using Git.",
}


def get_bot_response(user_msg):
    msg = user_msg.lower().strip()

    # Greetings
    if re.search(r'\b(hi|hello|hey|howdy|sup|what\'s up)\b', msg):
        return "Hey! 👋 I'm Achuthan's portfolio assistant. Ask me anything about his skills, projects, experience, or how to contact him!"

    # Name
    if re.search(r'\bname\b', msg):
        return f"His name is **{KNOWLEDGE['name']}** — a passionate Python & Django developer."

    # Role / job title
    if re.search(r'\b(role|position|title|job|work as|designation)\b', msg):
        return f"Achuthan works as a **{KNOWLEDGE['role']}**, specializing in backend development and REST APIs."

    # Location
    if re.search(r'\b(location|where|city|state|based|live|from)\b', msg):
        return f"📍 Achuthan is based in **{KNOWLEDGE['location']}**."

    # Contact / email
    if re.search(r'\b(email|mail|contact|reach|message)\b', msg):
        return f"You can reach Achuthan at:\n📧 **{KNOWLEDGE['email']}**\n📞 **{KNOWLEDGE['phone']}**\n💼 LinkedIn: {KNOWLEDGE['linkedin']}"

    # Phone
    if re.search(r'\b(phone|number|call|mobile)\b', msg):
        return f"📞 Achuthan's phone number is **{KNOWLEDGE['phone']}**."

    # LinkedIn
    if re.search(r'\blinkedin\b', msg):
        return f"🔗 LinkedIn: {KNOWLEDGE['linkedin']}"

    # GitHub
    if re.search(r'\bgithub\b', msg):
        return f"💻 GitHub: {KNOWLEDGE['github']}"

    # Experience / work
    if re.search(r'\b(experience|work|working|company|job|currently|employer|cloudstier)\b', msg):
        exp = KNOWLEDGE['experience'][0]
        points = '\n'.join(f"• {p}" for p in exp['points'][:5])
        return f"**{exp['title']}** at {exp['company']} ({exp['duration']})\n\n{points}"

    # Internship
    if re.search(r'\b(intern|internship|siit)\b', msg):
        return f"🎓 {KNOWLEDGE['internship']}"

    # Skills — general
    if re.search(r'\b(skill|skills|know|technologies|tech stack|expertise|good at|proficient)\b', msg):
        return (
            "Here are Achuthan's key skills:\n\n"
            "⚙️ **Backend:** Python, Django, DRF, REST APIs, Auth\n"
            "🗄️ **Database:** PostgreSQL, MySQL, SQLite, SQL\n"
            "🎨 **Frontend:** HTML5, CSS3, JavaScript, Bootstrap\n"
            "🚀 **Tools:** Git, Docker, Postman, VS Code\n"
            "☁️ **Deployment:** PythonAnywhere, AWS EC2"
        )

    # Python
    if re.search(r'\bpython\b', msg):
        return "✅ Yes! Python is Achuthan's primary language. He uses it with OOP principles and Django for backend development."

    # Django
    if re.search(r'\bdjango\b', msg):
        return "✅ Django is Achuthan's core framework. He uses Django MVT architecture, Django REST Framework (DRF), and builds production-grade APIs with it."

    # API / REST
    if re.search(r'\b(api|rest|drf|restful|endpoint)\b', msg):
        return "✅ Achuthan specializes in RESTful API development using Django REST Framework — including authentication, CRUD operations, and role-based access control."

    # Database
    if re.search(r'\b(database|db|sql|postgres|mysql|sqlite)\b', msg):
        return "🗄️ Achuthan is skilled in **PostgreSQL, MySQL, and SQLite**. He has designed schemas with 30+ tables, written complex joins, subqueries, and optimized queries with indexing."

    # Docker
    if re.search(r'\bdocker\b', msg):
        return "🐳 Achuthan has experience with **Docker** for containerizing applications."

    # Git / GitHub
    if re.search(r'\b(git|github|version control)\b', msg):
        return f"✅ Achuthan uses **Git & GitHub** for version control and team collaboration. GitHub: {KNOWLEDGE['github']}"

    # AWS
    if re.search(r'\b(aws|amazon|ec2|cloud)\b', msg):
        return "☁️ Achuthan has basic understanding of **AWS EC2** for web application deployment."

    # Projects — general
    if re.search(r'\b(project|projects|built|created|developed|portfolio)\b', msg):
        return (
            "Achuthan has worked on these projects:\n\n"
            "🧘 **WandaRelax (Nurture Wellness)** — Wellness booking platform with React Native, Node.js, PostgreSQL, Firebase & AWS S3\n\n"
            "🎬 **Movie Review Platform** — Full-stack Django app for browsing, reviewing & rating movies"
        )

    # WandaRelax
    if re.search(r'\b(wanda|relax|wellness|nurture|booking)\b', msg):
        p = KNOWLEDGE['projects'][0]
        features = '\n'.join(f"• {f}" for f in p['features'][:5])
        tech = ', '.join(p['tech'])
        return f"**{p['name']}**\n{p['description']}\n\n🛠️ Tech: {tech}\n\n{features}"

    # Movie Review
    if re.search(r'\b(movie|review|film)\b', msg):
        p = KNOWLEDGE['projects'][1]
        features = '\n'.join(f"• {f}" for f in p['features'])
        tech = ', '.join(p['tech'])
        return f"**{p['name']}**\n{p['description']}\n\n🛠️ Tech: {tech}\n\n{features}"

    # Education
    if re.search(r'\b(education|study|studied|college|university|degree|b\.e|engineering|academic)\b', msg):
        edu = KNOWLEDGE['education'][0]
        return f"🎓 **{edu['degree']}**\n{edu['college']}, {edu['location']} ({edu['year']})"

    # Course
    if re.search(r'\b(course|qspiders|training|certification)\b', msg):
        return f"📚 {KNOWLEDGE['courses']}"

    # Availability / hire
    if re.search(r'\b(available|hire|hiring|open|opportunity|freelance|job)\b', msg):
        return f"✅ {KNOWLEDGE['availability']}\n\n📧 Contact: {KNOWLEDGE['email']}\n📞 {KNOWLEDGE['phone']}"

    # Strengths
    if re.search(r'\b(strength|strong|best|good|quality|qualities)\b', msg):
        return f"💪 Achuthan's strengths: **{KNOWLEDGE['strengths']}**"

    # Summary / about
    if re.search(r'\b(about|summary|who|tell me|describe|background|profile)\b', msg):
        return f"👨‍💻 {KNOWLEDGE['summary']}\n\n📍 Based in {KNOWLEDGE['location']}\n📧 {KNOWLEDGE['email']}"

    # Thanks
    if re.search(r'\b(thanks|thank you|thankyou|thx|ty)\b', msg):
        return "You're welcome! 😊 Feel free to ask anything else about Achuthan."

    # Bye
    if re.search(r'\b(bye|goodbye|see you|cya|later)\b', msg):
        return "Goodbye! 👋 Feel free to come back anytime. You can also reach Achuthan at eachudhan2003@gmail.com"

    # Fallback
    return (
        "I'm not sure about that, but I can tell you about Achuthan's:\n\n"
        "• 💼 **Experience** — ask 'where does he work?'\n"
        "• 🛠️ **Skills** — ask 'what are his skills?'\n"
        "• 📁 **Projects** — ask 'what projects has he built?'\n"
        "• 🎓 **Education** — ask 'what is his education?'\n"
        "• 📞 **Contact** — ask 'how to contact him?'"
    )


@csrf_exempt
def chatbot(request):
    if request.method == 'POST':
        try:
            data     = json.loads(request.body)
            user_msg = data.get('message', '').strip()
            if not user_msg:
                return JsonResponse({'error': 'Empty message'}, status=400)

            response = get_bot_response(user_msg)

            ChatMessage.objects.create(
                user_message=user_msg,
                bot_response=response
            )

            return JsonResponse({'response': response})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=500)
    return JsonResponse({'error': 'Method not allowed'}, status=405)
