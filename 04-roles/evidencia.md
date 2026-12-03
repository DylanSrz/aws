# EJERCICIOS ROLES

## confianza.json
```json
{
    "Version": "2012-10-17",
    "Statement": [{
        "Effect": "Allow",
        "Principal": {
            "Service": "ec2.amazonaws.com"
        },
        "Action": "sts:AssumeRole"
    }]
}
```
## permisos.json
```json
{
    "Version": "2012-10-17",
    "Statement": [{
        "Effect": "Allow",
        "Action": ["s3:GetObject"],
        "Resource": "arn:aws:s3:::reportes-dylan-01/*"
    }]
}
```
## Paso 7
```bash
dylansrz@MacBook-Pro-de-Dylan practica-roles % aws iam create-role --role-name ec2-lector-s3

aws: [ERROR]: An error occurred (ParamValidation): the following arguments are required: --assume-role-policy-document

usage: aws [options] <command> <subcommand> [<subcommand> ...] [parameters]
To see help text, you can run:

  aws help
  aws <command> help
  aws <command> <subcommand> help
```

## Paso 9
```bash
dylansrz@MacBook-Pro-de-Dylan practica-roles % aws iam get-role --role-name ec2-lector-s3
{
    "Role": {
        "Path": "/",
        "RoleName": "ec2-lector-s3",
        "RoleId": "AROASTQDKXMVJH2VQ74ET",
        "Arn": "arn:aws:iam::179321879338:role/ec2-lector-s3",
        "CreateDate": "2026-12-03T14:47:11+00:00",
        "AssumeRolePolicyDocument": {
            "Version": "2012-10-17",
            "Statement": [
                {
                    "Effect": "Allow",
                    "Principal": {
                        "Service": "ec2.amazonaws.com"
                    },
                    "Action": "sts:AssumeRole"
                }
            ]
        },
        "MaxSessionDuration": 3600,
        "MaxSigninSessionDuration": 3600,
        "RoleLastUsed": {}
    }
}
```

## Paso 13
```bash
dylansrz@MacBook-Pro-de-Dylan practica-roles % aws iam get-role-policy --role-name ec2-lector-s3 --policy-name leer-reportes
{
    "RoleName": "ec2-lector-s3",
    "PolicyName": "leer-reportes",
    "PolicyDocument": {
        "Version": "2012-10-17",
        "Statement": [
            {
                "Effect": "Allow",
                "Action": [
                    "s3:GetObject"
                ],
                "Resource": "arn:aws:s3:::reportes-dylan-01/*"
            }
        ]
    }
}
```

## Paso 16
```bash
dylansrz@MacBook-Pro-de-Dylan practica-roles % aws iam get-role --role-name ec2-lector-s3                       
{
    "Role": {
        "Path": "/",
        "RoleName": "ec2-lector-s3",
        "RoleId": "AROASTQDKXMVJH2VQ74ET",
        "Arn": "arn:aws:iam::179321879338:role/ec2-lector-s3",
        "CreateDate": "2026-12-03T14:47:11+00:00",
        "AssumeRolePolicyDocument": {
            "Version": "2012-10-17",
            "Statement": [
                {
                    "Effect": "Allow",
                    "Principal": {
                        "Service": "ec2.amazonaws.com"
                    },
                    "Action": "sts:AssumeRole"
                }
            ]
        },
        "Description": "Rol para que EC2 lea reportes",
        "MaxSessionDuration": 3600,
        "MaxSigninSessionDuration": 3600,
        "Tags": [
            {
                "Key": "semana",
                "Value": "1"
            }
        ],
        "RoleLastUsed": {}
    }
}

```
## Paso 19
```bash
dylansrz@MacBook-Pro-de-Dylan practica-roles % aws iam get-instance-profile --instance-profile-name ec2-lector-s3
{
    "InstanceProfile": {
        "Path": "/",
        "InstanceProfileName": "ec2-lector-s3",
        "InstanceProfileId": "AIPASTQDKXMVPAEXQOOKV",
        "Arn": "arn:aws:iam::179321879338:instance-profile/ec2-lector-s3",
        "CreateDate": "2026-12-03T15:41:18+00:00",
        "Roles": [
            {
                "Path": "/",
                "RoleName": "ec2-lector-s3",
                "RoleId": "AROASTQDKXMVJH2VQ74ET",
                "Arn": "arn:aws:iam::179321879338:role/ec2-lector-s3",
                "CreateDate": "2026-12-03T14:47:11+00:00",
                "AssumeRolePolicyDocument": {
                    "Version": "2012-10-17",
                    "Statement": [
                        {
                            "Effect": "Allow",
                            "Principal": {
                                "Service": "ec2.amazonaws.com"
                            },
                            "Action": "sts:AssumeRole"
                        }
                    ]
                }
            }
        ],
        "Tags": []
    }
}
```
## Paso 20
```bash
dylansrz@MacBook-Pro-de-Dylan practica-roles % aws iam delete-role --role-name ec2-lector-s3                     

aws: [ERROR]: An error occurred (DeleteConflict) when calling the DeleteRole operation: Cannot delete entity, must remove roles from instance profile first.
```