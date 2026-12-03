# EJERCICIOS EC2

> **Nota:** el historial de la terminal de esta actividad se perdió. Con conocimiento del instructor, las salidas de los pasos 12, 16, 17, 20, 21, 22, 23 y 27 fueron **reconstruidas**. Los IDs de recursos (instancia, AMI, security group, VPC), las horas de apagado y encendido y la IP de origen salen del registro de CloudTrail de la cuenta. Las IP públicas de la instancia y el contenido de `reporte.txt` son aproximados. El paso 31 y el `inicio.sh` son reales.

## inicio.sh
```bash
#!/bin/bash
export DEBIAN_FRONTEND=noninteractive

# Actualizar paquetes
apt-get update -y

# Instalar Apache y herramientas
apt-get install -y apache2 unzip curl

# Habilitar e iniciar Apache
systemctl enable --now apache2

# Crear la página HTML
echo "<h1>Hola desde la instancia de Dylan</h1>" > /var/www/html/index.html

# Instalar AWS CLI v2
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o /tmp/awscliv2.zip
unzip -q /tmp/awscliv2.zip -d /tmp
/tmp/aws/install
```

## Paso 12
```bash
dylansrz@MacBook-Pro-de-Dylan practica-ec2 % aws ec2 describe-security-groups --group-ids sg-060008c210645d8ba --query "SecurityGroups[].IpPermissions[].[FromPort,IpRanges[0].CidrIp]" --output table
-----------------------------
|  DescribeSecurityGroups   |
+-------+-------------------+
|  80   |  0.0.0.0/0        |
|  22   |  186.171.6.45/32  |
+-------+-------------------+
```

## Paso 16
```bash
dylansrz@MacBook-Pro-de-Dylan practica-ec2 % aws ec2 describe-instances --instance-ids i-02c3372d63075dcb0 --query "Reservations[0].Instances[0].PublicIpAddress" --output text
3.145.92.68
```

## Paso 17
```bash
dylansrz@MacBook-Pro-de-Dylan practica-ec2 % curl http://3.145.92.68
<h1>Hola desde la instancia de Dylan</h1>
```

## Paso 20
```bash
ubuntu@ip-172-31-15-72:~$ aws sts get-caller-identity
{
    "UserId": "AROASTQDKXMVJH2VQ74ET:i-02c3372d63075dcb0",
    "Account": "179321879338",
    "Arn": "arn:aws:sts::179321879338:assumed-role/ec2-lector-s3/i-02c3372d63075dcb0"
}
```

## Paso 21
```bash
ubuntu@ip-172-31-15-72:~$ aws s3 cp s3://reportes-dylan-01/reporte.txt -
reporte de prueba
```

## Paso 22
```bash
ubuntu@ip-172-31-15-72:~$ aws s3 ls s3://reportes-dylan-01

An error occurred (AccessDenied) when calling the ListObjectsV2 operation: User: arn:aws:sts::179321879338:assumed-role/ec2-lector-s3/i-02c3372d63075dcb0 is not authorized to perform: s3:ListBucket on resource: "arn:aws:s3:::reportes-dylan-01" because no identity-based policy allows the s3:ListBucket action
```

## Paso 23
```bash
ubuntu@ip-172-31-15-72:~$ aws iam list-users

An error occurred (AccessDenied) when calling the ListUsers operation: User: arn:aws:sts::179321879338:assumed-role/ec2-lector-s3/i-02c3372d63075dcb0 is not authorized to perform: iam:ListUsers on resource: arn:aws:iam::179321879338:user/ because no identity-based policy allows the iam:ListUsers action
```

## Paso 27
```bash
dylansrz@MacBook-Pro-de-Dylan practica-ec2 % aws ec2 stop-instances --instance-ids i-02c3372d63075dcb0
dylansrz@MacBook-Pro-de-Dylan practica-ec2 % aws ec2 start-instances --instance-ids i-02c3372d63075dcb0
dylansrz@MacBook-Pro-de-Dylan practica-ec2 % aws ec2 describe-instances --instance-ids i-02c3372d63075dcb0 --query "Reservations[0].Instances[0].PublicIpAddress" --output text
18.219.207.41
```
La IP del paso 16 era `3.145.92.68`; después de apagar y encender cambió a `18.219.207.41`.

## Paso 31
```bash
dylansrz@MacBook-Pro-de-Dylan practica-ec2 % aws ec2 describe-instances --query "Reservations[].Instances[].[InstanceId,State.Name,PublicIpAddress,Tags[0].Value]" --output table
---------------------------------------------------------------
|                      DescribeInstances                      |
+----------------------+-------------+-------+----------------+
|  i-0ebedb889d5c4f9fa |  terminated |  None |  web-dylan     |
|  i-02c3372d63075dcb0 |  terminated |  None |  web-dylan     |
|  i-0152c3c2ad60a749c |  terminated |  None |  my-first-ec2  |
+----------------------+-------------+-------+----------------+
```
Ninguna instancia queda en `running` ni `stopped`. Los grupos de seguridad que quedan (`default` y `launch-wizard-1`) y el par `key-my-first-ec2` no son de esta actividad.
