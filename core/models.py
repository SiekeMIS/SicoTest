from django.contrib.auth.models import AbstractUser
from django.db import models


class Usuario(AbstractUser):
    ROLES = [
        ('psicologo', 'Psicólogo'),
        ('evaluado', 'Evaluado'),
        ('admin', 'Administrador'),
    ]

    rol = models.CharField(max_length=20, choices=ROLES)
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    # ⚡ Indicamos que el login será con email, no con username
    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = []  # No pedirá username al crear usuario

    email = models.EmailField(unique=True)  # Aseguramos que sea único

    def __str__(self):
        return f"{self.email} ({self.rol})"


class Test(models.Model):
    nombre = models.CharField(max_length=150)
    descripcion = models.TextField(blank=True, null=True)
    creado_por = models.ForeignKey(
        Usuario, on_delete=models.SET_NULL, null=True, related_name="tests_creados"
    )
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.nombre


class Pregunta(models.Model):
    TIPOS = [
        ('opcion_multiple', 'Opción Múltiple'),
        ('likert', 'Escala Likert'),
        ('verdadero_falso', 'Verdadero/Falso'),
        ('abierta', 'Abierta'),
    ]
    test = models.ForeignKey(Test, on_delete=models.CASCADE, related_name="preguntas")
    enunciado = models.TextField()
    tipo = models.CharField(max_length=20, choices=TIPOS)
    orden = models.IntegerField()

    def __str__(self):
        return f"{self.test.nombre} - {self.enunciado[:30]}"


class OpcionRespuesta(models.Model):
    pregunta = models.ForeignKey(
        Pregunta, on_delete=models.CASCADE, related_name="opciones"
    )
    texto_opcion = models.CharField(max_length=255)
    valor = models.IntegerField(null=True, blank=True)

    def __str__(self):
        return f"{self.texto_opcion} ({self.pregunta.test.nombre})"


class Evaluacion(models.Model):
    ESTADOS = [
        ('pendiente', 'Pendiente'),
        ('completado', 'Completado'),
        ('expirado', 'Expirado'),
    ]
    test = models.ForeignKey(Test, on_delete=models.CASCADE, related_name="evaluaciones")
    psicologo = models.ForeignKey(
        Usuario, on_delete=models.CASCADE, related_name="evaluaciones_realizadas"
    )
    evaluado = models.ForeignKey(
        Usuario, on_delete=models.CASCADE, related_name="evaluaciones_recibidas"
    )
    codigo_acceso = models.CharField(max_length=20, unique=True)
    estado = models.CharField(max_length=20, choices=ESTADOS, default='pendiente')
    fecha_creacion = models.DateTimeField(auto_now_add=True)
    fecha_finalizacion = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Eval {self.id} - {self.test.nombre} ({self.estado})"


class Respuesta(models.Model):
    evaluacion = models.ForeignKey(
        Evaluacion, on_delete=models.CASCADE, related_name="respuestas"
    )
    pregunta = models.ForeignKey(Pregunta, on_delete=models.CASCADE)
    opcion = models.ForeignKey(
        OpcionRespuesta, on_delete=models.SET_NULL, null=True, blank=True
    )
    respuesta_texto = models.TextField(null=True, blank=True)
    fecha_respuesta = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Resp de Eval {self.evaluacion.id} - Preg {self.pregunta.id}"


class Resultado(models.Model):
    evaluacion = models.OneToOneField(
        Evaluacion, on_delete=models.CASCADE, related_name="resultado"
    )
    puntaje_total = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    interpretacion = models.TextField(blank=True, null=True)
    fecha_generacion = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Resultado Eval {self.evaluacion.id}"
