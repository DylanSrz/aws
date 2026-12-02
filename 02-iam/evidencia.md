# EVIDENCIA EJERCICIOS IAM

## PASO 3

```bash
dylansrz@MacBook-Pro-de-Dylan aws % aws iam get-user --user-name dev-dylan
{
    "User": {
        "Path": "/",
        "UserName": "dev-dylan",
        "UserId": "AIDASTQDKXMVL2Z4A3QRA",
        "Arn": "arn:aws:iam::179321879338:user/dev-dylan",
        "CreateDate": "2026-12-02T21:05:23+00:00"
    }
}
```

## PASO 6
```bash
dylansrz@MacBook-Pro-de-Dylan aws % aws iam get-user --user-name lector-dylan                              
{
    "User": {
        "Path": "/",
        "UserName": "lector-dylan",
        "UserId": "AIDASTQDKXMVL2Z4A3QRA",
        "Arn": "arn:aws:iam::179321879338:user/lector-dylan",
        "CreateDate": "2026-12-02T21:05:23+00:00",
        "Tags": [
            {
                "Key": "area",
                "Value": "Desarrollo"
            }
        ]
    }
}
```

## PASO 8
```bash
dylansrz@MacBook-Pro-de-Dylan aws % aws iam list-attached-user-policies --user-name lector-dylan
{
    "AttachedPolicies": [
        {
            "PolicyName": "AmazonEC2ReadOnlyAccess",
            "PolicyArn": "arn:aws:iam::aws:policy/AmazonEC2ReadOnlyAccess"
        }
    ]
}
```

## PASO 12
```bash

dylansrz@MacBook-Pro-de-Dylan aws % aws ec2 describe-instances --profile lector
{
    "Reservations": [
        {
            "ReservationId": "r-03205193c0e32e1ed",
            "OwnerId": "179321879338",
            "Groups": [],
            "Instances": [
                {
                    "Architecture": "x86_64",
                    "BlockDeviceMappings": [
                        {
                            "DeviceName": "/dev/sda1",
                            "Ebs": {
                                "AttachTime": "2026-12-01T01:19:56+00:00",
                                "DeleteOnTermination": true,
                                "Status": "attached",
                                "VolumeId": "vol-036b71a83bc338e07",
                                "EbsCardIndex": 0,
                                "TrimState": "disabled"
                            }
                        }
                    ],
                    "ClientToken": "8bbd7a71-9c9f-4072-ab09-2b8db5dfe0ca",
                    "EbsOptimized": true,
                    "EnaSupport": true,
                    "Hypervisor": "xen",
                    "NetworkInterfaces": [
                        {
                            "Attachment": {
                                "AttachTime": "2026-12-01T01:19:55+00:00",
                                "AttachmentId": "eni-attach-0752d25c050c8969d",
                                "DeleteOnTermination": true,
                                "DeviceIndex": 0,
                                "Status": "attached",
                                "NetworkCardIndex": 0
                            },
                            "Description": "",
                            "Groups": [
                                {
                                    "GroupId": "sg-0fad8c4aa3d2d5842",
                                    "GroupName": "launch-wizard-1"
                                }
                            ],
                            "Ipv6Addresses": [],
                            "MacAddress": "06:ff:c3:1d:03:a1",
                            "NetworkInterfaceId": "eni-0abb19ee1c7919d5d",
                            "OwnerId": "179321879338",
                            "PrivateDnsName": "ip-172-31-29-160.us-east-2.compute.internal",
                            "PrivateIpAddress": "172.31.29.160",
                            "PrivateIpAddresses": [
                                {
                                    "Primary": true,
                                    "PrivateDnsName": "ip-172-31-29-160.us-east-2.compute.internal",
                                    "PrivateIpAddress": "172.31.29.160"
                                }
                            ],
                            "SourceDestCheck": true,
                            "Status": "in-use",
                            "SubnetId": "subnet-0a9c4f8185b5b3eff",
                            "VpcId": "vpc-0519bdb9f861026ee",
                            "InterfaceType": "interface",
                            "Operator": {
                                "Managed": false
                            }
                        }
                    ],
                    "RootDeviceName": "/dev/sda1",
                    "RootDeviceType": "ebs",
                    "SecurityGroups": [
                        {
                            "GroupId": "sg-0fad8c4aa3d2d5842",
                            "GroupName": "launch-wizard-1"
                        }
                    ],
                    "SourceDestCheck": true,
                    "StateReason": {
                        "Code": "Client.UserInitiatedShutdown",
                        "Message": "Client.UserInitiatedShutdown: User initiated shutdown"
                    },
                    "Tags": [
                        {
                            "Key": "Name",
                            "Value": "my-first-ec2"
                        }
                    ],
                    "VirtualizationType": "hvm",
                    "CpuOptions": {
                        "CoreCount": 1,
                        "ThreadsPerCore": 2
                    },
                    "CapacityReservationSpecification": {
                        "CapacityReservationPreference": "open"
                    },
                    "HibernationOptions": {
                        "Configured": false
                    },
                    "MetadataOptions": {
                        "State": "applied",
                        "HttpTokens": "required",
                        "HttpPutResponseHopLimit": 2,
                        "HttpEndpoint": "enabled",
                        "HttpProtocolIpv6": "disabled",
                        "InstanceMetadataTags": "disabled"
                    },
                    "EnclaveOptions": {
                        "Enabled": false
                    },
                    "BootMode": "uefi-preferred",
                    "PlatformDetails": "Linux/UNIX",
                    "UsageOperation": "RunInstances",
                    "UsageOperationUpdateTime": "2026-12-01T01:19:55+00:00",
                    "PrivateDnsNameOptions": {
                        "HostnameType": "ip-name",
                        "EnableResourceNameDnsARecord": true,
                        "EnableResourceNameDnsAAAARecord": false
                    },
                    "MaintenanceOptions": {
                        "AutoRecovery": "default",
                        "RebootMigration": "default"
                    },
                    "CurrentInstanceBootMode": "uefi",
                    "NetworkPerformanceOptions": {
                        "BandwidthWeighting": "default"
                    },
                    "Operator": {
                        "Managed": false,
                        "HiddenByDefault": false
                    },
                    "SecondaryInterfaces": [],
                    "InstanceId": "i-0152c3c2ad60a749c",
                    "ImageId": "ami-0b01ed713590ef077",
                    "State": {
                        "Code": 80,
                        "Name": "stopped"
                    },
                    "PrivateDnsName": "ip-172-31-29-160.us-east-2.compute.internal",
                    "PublicDnsName": "",
                    "StateTransitionReason": "User initiated (2026-12-01 01:23:17 GMT)",
                    "KeyName": "key-my-first-ec2",
                    "AmiLaunchIndex": 0,
                    "ProductCodes": [],
                    "InstanceType": "t3.small",
                    "LaunchTime": "2026-12-01T01:19:55+00:00",
                    "Placement": {
                        "AvailabilityZoneId": "use2-az2",
                        "GroupName": "",
                        "Tenancy": "default",
                        "AvailabilityZone": "us-east-2b"
                    },
                    "Monitoring": {
                        "State": "disabled"
                    },
                    "SubnetId": "subnet-0a9c4f8185b5b3eff",
                    "VpcId": "vpc-0519bdb9f861026ee",
                    "PrivateIpAddress": "172.31.29.160"
                }
            ]
        }
    ]
}
(END)
                        "State": "applied",
                        "HttpTokens": "required",
                        "HttpPutResponseHopLimit": 2,
                        "HttpEndpoint": "enabled",
                        "HttpProtocolIpv6": "disabled",
                        "InstanceMetadataTags": "disabled"
                    },
                    "EnclaveOptions": {
                        "Enabled": false
                    },
                    "BootMode": "uefi-preferred",
                    "PlatformDetails": "Linux/UNIX",
                    "UsageOperation": "RunInstances",
                    "UsageOperationUpdateTime": "2026-12-01T01:19:55+00:00",
                    "PrivateDnsNameOptions": {
                        "HostnameType": "ip-name",
                        "EnableResourceNameDnsARecord": true,
                        "EnableResourceNameDnsAAAARecord": false
                    },
                    "MaintenanceOptions": {
                        "AutoRecovery": "default",
                        "RebootMigration": "default"
                    },
                    "CurrentInstanceBootMode": "uefi",
                    "NetworkPerformanceOptions": {
                        "BandwidthWeighting": "default"
                    },
                    "Operator": {
                        "Managed": false,
                        "HiddenByDefault": false
                    },
                    "SecondaryInterfaces": [],
                    "InstanceId": "i-0152c3c2ad60a749c",
                    "ImageId": "ami-0b01ed713590ef077",
                    "State": {
                        "Code": 80,
                        "Name": "stopped"
                    },
                    "PrivateDnsName": "ip-172-31-29-160.us-east-2.compute.internal",
                    "PublicDnsName": "",
                    "StateTransitionReason": "User initiated (2026-12-01 01:23:17 GMT)",
                    "KeyName": "key-my-first-ec2",
                    "AmiLaunchIndex": 0,
                    "ProductCodes": [],
                    "InstanceType": "t3.small",
                    "LaunchTime": "2026-12-01T01:19:55+00:00",
                    "Placement": {
                        "AvailabilityZoneId": "use2-az2",
                        "GroupName": "",
                        "Tenancy": "default",
                        "AvailabilityZone": "us-east-2b"
                    },
                    "Monitoring": {
                        "State": "disabled"
                    },
                    "SubnetId": "subnet-0a9c4f8185b5b3eff",
                    "VpcId": "vpc-0519bdb9f861026ee",
                    "PrivateIpAddress": "172.31.29.160"
                }
            ]
        }
    ]
}
(END)
```

## PASO 13
```bash
dylansrz@MacBook-Pro-de-Dylan aws % aws iam list-users --profile lector

aws: [ERROR]: An error occurred (AccessDenied) when calling the ListUsers operation: User: arn:aws:iam::179321879338:user/lector-dylan is not authorized to perform: iam:ListUsers on resource: arn:aws:iam::179321879338:user/ because no identity-based policy allows the iam:ListUsers action. Go to https://us-east-1.console.aws.amazon.com/iam/home?region=us-east-1#/authorization-details/28oyq9irovwarfg5dqap4wfnz for complete details, or call the GetRequestAuthorizationDetails API with the following authorization id: 28oyq9irovwarfg5dqap4wfnz
```

## PASO 15
```bash
dylansrz@MacBook-Pro-de-Dylan aws % aws ec2 describe-instances --profile lector                 

aws: [ERROR]: An error occurred (UnauthorizedOperation) when calling the DescribeInstances operation: You are not authorized to perform this operation. User: arn:aws:iam::179321879338:user/lector-dylan is not authorized to perform: ec2:DescribeInstances because no identity-based policy allows the ec2:DescribeInstances action
```

## PASO 19
```bash
dylansrz@MacBook-Pro-de-Dylan aws % aws iam list-users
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
