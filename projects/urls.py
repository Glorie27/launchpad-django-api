from django.urls import path
from .views import ProjectList, project_list_view

urlpatterns = [
    path('projects/', ProjectList.as_view(), name='project-list'),
    path('projects-page/', project_list_view, name='project-list-page'),
]