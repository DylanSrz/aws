# EVIDENCIA EJERCICIO

## Url api funcionando
```
http://13.59.236.130:3000/api/health
```
```text
http://13.59.236.130:3000/api/productos
```
```text
http://13.59.236.130:3000/api/docs
```

## Screenshot respuesta navegador

### api/health
![api/health](image.png)

### api/productos
![api/productos](image-1.png)

### api/docs
![api/docs](image-2.png)

## Docker compose ps
(dentro de la instancia)
![docker compose ps dentro de la instancia](image-3.png)

## Reglas de entrada

![reglas de entrada desde la consola web](image-4.png)

## Preguntas parte 6

**1. Detén la instancia, enciéndela de nuevo y compara la IP pública. ¿Cambió?:**

    R/= Sí cambio, cada vez que detengo e inicio la instancia cambia su dirección IP pública.

**2. Vuelve a probar tu API con la IP nueva. ¿Responde sola?:**

    R/= Sí, responde sola. Gracias a que en el docker-compose.yml le agregue "restart: unless-stopped" a cada servicio (api y db).