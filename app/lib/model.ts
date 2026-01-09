// Centralized request/response payload models for API calls

export interface SignerConfig {
    secret: string;               // client secret or per-session key
    saltBytes: number;           // default 16
    saltFormat: 'hex'|'base64';  // default 'hex'
    tsSkewSecs: number;          // acceptable skew (for validation, optional)
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface EmptyRequest {}


export interface LoginResponse {
    // user: { id: string; email: string; name?: string };
    data: {
        access_token: string;
        refresh_token: string;
    };
}

export interface AuthToken {
    scope: string;
    access_token: string;
    refresh_token: string;
    token_type: string;
    expires_in: number;
}

export interface AuthUrlResponse {
    authorizerUrl: string;
}

// User Permissions
export interface UserPermissionResponse {
    data: {
        permissions: string[];
    };
}

// User
export interface ProfileAccount {
    data: {
        publicId: string;
        username: string;
        profile: {
            email: string;
            firstName: string;
            middleName: string;
            lastName: string;
            phoneNumber: string;
            profilePicture: string;
            settings: {
                role: string,
                isEmailVerified: boolean
            }
        }
    }
}

export interface ProfileUpdateRequest {
    profile: {
        firstName: string;
        middleName: string;
        lastName: string;
        email: string;
        phoneNumber: string;
        profilePicture: string;
        settings: {
            role: string,
            isEmailVerified: boolean
        }
    }
}

export interface PasswordResetResponse {
    data: {
        message: string;
    }
}

export interface PasswordUpdateResponse {
    data: string
}

export interface OtpVerificationResponse {
    data: {
        message: string;
        publicId: string;
    }
}

// Change Password (inferred from the ChangeUserPassword screen)
// Typical backend contract: requires a current password and new password.
// Confirm password is client-side validation only, but we keep it optional in case the backend needs it.
export interface ChangePasswordRequest {
    currentPassword: string;
    newPassword: string;
    confirmPassword?: string;
}

export interface ChangePasswordResponse {
    data: string;
    message?: string;
}

export interface UserAccountRequest {
    email: string;
    username: string;
    firstName: string;
    lastName: string;
    password: string;
    phone: string;
    role: string;
    appId: string;
}

export interface UserAccountResponse {
    data: {
        publicId: string;
        message?: string;
    }
}

export interface OperatorVerificationRequest {
    firstname: string;
    lastname: string;
    phone_no: string;
    regNumber: string;
}

export interface OperatorVerificationResponse {
    data: {
        idNumber: string;
        name: string;
        address: string;
        type: string;
        contact: string;
        details: {
            id: number;
            cac?: {
                lga: string;
                city: string;
                state: string;
                rcNumber: string;
                affiliates: string;
                companyName: string;
                companyType: string;
                companyEmail: string;
                shareCapital: number;
                branchAddress: string;
                classification: string;
                registrationDate: string;
                headOfficeAddress: string;
                shareCapitalInWords: string;
            }
            nin?: {
                nin: string;
                firstname: string;
                lastname: string;
                middlename: string;
                gender: string;
                phone: string;
                picture: string;
                birthdate: string;
                residence: {
                    lga: string;
                    state: string;
                    address1: string;
                }
            }
            status: {
                state: string;
                status: string;
            }
        }
        createdOn: string;
    }
}

export interface CompanyRequest {
    registrationNumber: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    lga: string;
    contactPerson: string;
    contactPersonPhone: string;
    contactPersonEmail: string;
    userId: string;
}

export interface CompanyResponse {
    data: {
        publicId: string;
        registrationNumber: string;
        name: string;
        email: string;
        phone: string;
        address: string;
        lga: string;
        contactPerson: string;
        contactPersonPhone: string;
        contactPersonEmail: string;
    }
}

export interface UploadRequest {
    base64Image: string;
    resourceType: string;
}
export interface UploadResponse {
    data: {
        resourceUrl: string;
    }
}

export interface CountryResponse {
    data: {
        name: string,
        isoAlpha2: string,
        isoAlpha3: string,
        capital: string,
        dialingCode: string,
        flag: string,
        continentCode: number,
        createdOn: string
    }
}

export interface StateResponse {
    data: {
        name: string,
        code: string,
        postalCode: string,
        countryCode: string,
        createdOn: string
    }
}

export interface GenericResponse<T> {
    data: {
        page: number;
        size: number;
        totalPages: number;
        total: number;
        previous: number;
        next: number;
        data: [ T ]
    }
}

export interface TenantRequest {
    name: string;
    schema: string;
    serverJwk: string;
    logo: string;
    refNumber: string;
    organizationData: {
        info: {
            name: string;
            description: string;
            type: string;
            regNumber: string;
            email: string;
            phone: string;
            website: string; 
            address: {
                street: string;
                city: string;
                state: string;
                zip: string;
                country: string
            }
        },
        representative: {
            title: string;
            role: string;
            firstName: string;
            lastName: string;
            email: string;
            phone: string;
            department: string;
            primaryContact: boolean;
            authorizedSignatory: false
        },
        programPreference: {
            generalCertification: boolean;
            advanceCertification: false;
            specialistCertification: false;
            professionalCertification: false
            skillsAssessment: boolean;
            specialAccommodation: boolean;
            estimatedCandidates: string;
            preferredPeriod: string;
            preferredExamFormat: string;
            accommodationDetails: string | null;
        },
        documents: {
            regCertificate: string;
            taxCertificate: string;
            authorizationLetter: string;
            additionalDocuments: string;
        }
    } | null
}

export interface TenantResponse {
    data: {
        id: string;
        name: string;
        schema: string;
        status: string;
        logo: string;
        refNumber: string;
        organizationData: {
            info: {
                name: string;
                description: string;
                type: string;
                regNumber: string;
                email: string;
                phone: string;
                address: {
                    street: string;
                    city: string;
                    state: string;
                    zip: string;
                    country: string;
                },
                website: string;
            },
            representative: {
                title: string;
                role: string;
                firstName: string;
                lastName: string;
                email: string;
                phone: string;
                department: string;
                primaryContact: boolean;
                authorizedSignatory: true
            },
            programPreference: {
                generalCertification: boolean;
                advanceCertification: boolean;
                specialistCertification: boolean;
                professionalCertification: boolean;
                skillsAssessment: boolean;
                specialAccommodation: boolean;
                estimatedCandidates: string;
                preferredPeriod: string;
                preferredExamFormat: string;
            },
            documents: {
                regCertificate: string;
                regVerificationStatus: string;
                taxCertificate: string;
                taxVerificationStatus: string;
                authorizationLetter: string;
                authorityVerificationStatus: string;
                additionalDocuments: string;
                additionalDocsVerificationStatus: string;
            }
        }
    }
}

export interface TenantDocumentUpdateRequest {
    date: {
        regCertificate: string;
        taxCertificate: string;
        authorizationLetter: string;
        additionalDocuments: string;
        regVerificationStatus: string;
        taxVerificationStatus: string;
        authorityVerificationStatus: string;
        additionalDocsVerificationStatus: string;
    }
}

export interface TenantUpdateRequest {
    id: string;
    body: TenantRequest;
}