from django.contrib import admin
from .models import Usuario, Test, Pregunta, OpcionRespuesta, Evaluacion, Respuesta, Resultado

admin.site.register(Usuario)
admin.site.register(Test)
admin.site.register(Pregunta)
admin.site.register(OpcionRespuesta)
admin.site.register(Evaluacion)
admin.site.register(Respuesta)
admin.site.register(Resultado)
