from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    UsuarioViewSet, TestViewSet, PreguntaViewSet, OpcionRespuestaViewSet,
    EvaluacionViewSet, RespuestaViewSet, ResultadoViewSet
)

router = DefaultRouter()
router.register(r'usuarios', UsuarioViewSet)
router.register(r'tests', TestViewSet)
router.register(r'preguntas', PreguntaViewSet)
router.register(r'opciones', OpcionRespuestaViewSet)
router.register(r'evaluaciones', EvaluacionViewSet)
router.register(r'respuestas', RespuestaViewSet)
router.register(r'resultados', ResultadoViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
