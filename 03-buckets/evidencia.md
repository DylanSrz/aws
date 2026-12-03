# EJERCICIOS BUCKETS

## Paso 3
```bash
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws s3api get-bucket-location --bucket practica-dylan-01
{
    "LocationConstraint": "us-east-2"
}
```

## Paso 7
```bash
dylansrz@MacBook-Pro-de-Dylan 03-buckets % aws s3 ls s3://practica-dylan-01 --recursive --human-readable --summarize
2026-12-02 17:47:51   13 Bytes notas.txt
2026-12-02 17:50:22   15 Bytes secreto.txt
2026-12-02 17:50:22   14 Bytes tareas.txt

Total Objects: 3
   Total Size: 42 Bytes
```

## Paso 13
```bash
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws s3 cp s3://practica-dylan-01/notas.txt -
este es notas
aqui le agregue una linea%   
```

## Paso 16
```bash
AccessDeniedRequest has expired602026-12-02T23:15:04Z2026-12-02T23:15:11Z0RY9VFRDYSSN77659Hl8yM6D2ch/vR8ZXhzJTRgMR46FKlmilwyN4XwPVo4pEXlb7e27bIPl2GVbtnZA/fT3OTehJ76nhtS2bCaMswcNxXz5prI7
```

## Paso 21
```bash
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws s3 cp s3://practica-dylan-01/notas.txt - --profile lector-s3
este es notas
aqui le agregue una linea%   
```

## Paso 22
```bash
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws s3 ls s3://practica-dylan-01 --profile lector-s3            

aws: [ERROR]: An error occurred (AccessDenied) when calling the ListObjectsV2 operation: User: arn:aws:iam::179321879338:user/lector-s3-dylan is not authorized to perform: s3:ListBucket on resource: "arn:aws:s3:::practica-dylan-01" because no identity-based policy allows the s3:ListBucket action
```

## Paso 23
```bash
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws s3 rm s3://practica-dylan-01/secreto.txt --profile lector-s3
delete failed: s3://practica-dylan-01/secreto.txt An error occurred (AccessDenied) when calling the DeleteObject operation: User: arn:aws:iam::179321879338:user/lector-s3-dylan is not authorized to perform: s3:DeleteObject on resource: "arn:aws:s3:::practica-dylan-01/secreto.txt" because no identity-based policy allows the s3:DeleteObject action
```

## Paso 24
```bash
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws s3 rb s3://practica-dylan-01
remove_bucket failed: s3://practica-dylan-01 An error occurred (BucketNotEmpty) when calling the DeleteBucket operation: The bucket you tried to delete is not empty
```

## Paso 29
```bash
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws s3 ls
dylansrz@MacBook-Pro-de-Dylan practica-s3 % aws iam list-users
{
    "Users": [
        {
            "Path": "/",
            "UserName": "DylanSrz-admin",
            "UserId": "AIDASTQDKXMVDFX5H3EX6",
            "Arn": "arn:aws:iam::179321879338:user/DylanSrz-admin",
            "CreateDate": "2026-12-02T20:48:09+00:00"
        }
    ]
}
```