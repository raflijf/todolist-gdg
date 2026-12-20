# To Do List
Case 3 Google Developer Group Universitas Sriwijaya

## Tech stack
- javascript
- react
- heroUi
- python
- django & django rest framework
- sqlite 3

## Requirements
- python 3
- pip 22.2
- node.js 
- npm 

## Instalasi
!! sebelum instalasi pastikan semua requirement sudah terinstall

- clone repo 
```bash  
git clone https://github.com/raflijf/todolist-gdg.git
```
- masuk ke folder `/todolist-gdg`
```bash 
cd todolist-gdg
```
dimulai dari frontend dulu  jika anda mulai dari backend itu juga bisa tinggal sesuaikan aja

### frontend
- masuk ke folder `/frontend`
```bash 
cd frontend
```
- install dependencies
```bash 
npm install
```
- jalanakan 
```bash 
npm run dev
```

### backend
- buat terminal baru dan terpisah dari terminal frontend dan masuk ke folder todolist-gdg
- buat virtual environment
```bash 
python -m venv .venv
```
- aktifkan `.venv`
```bash 
.venv\Scripts\activate

# jika ingin menonaktifkan venv
.venv\Scripts\deactivate
```
- masuk ke  `/backend`
``` bash 
cd backend
```
- install dependencies di requirements.txt
```bash
pip install -r requirements.txt
```
- copy dan rename `.env.example` jadi `.env`
- generate secret key 
```bash
python -c "from django.core.management.utils import get_random_secret_key; print(get_random_secret_key())"
```
- copy secret key yang digenerate tadi
- paste ke `SECRET_KEY` di `.env` 
```env
SECRET_KEY = "django-insecure-[paste disini]"
```
- migrate db
```bash
python manage.py migrate
```
- buat superuser (opsional)
```bash
python manage.py createsuperuser
```
- jalankan django 
```bash
python manage.py runserver
```
- masuk ke endpoint utama API
```bash
http://127.0.0.1:8000/api/tasks/
```









