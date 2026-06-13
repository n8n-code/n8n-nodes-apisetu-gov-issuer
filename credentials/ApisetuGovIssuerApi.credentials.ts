import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovIssuerApi implements ICredentialType {
        name = 'N8nDevApisetuGovIssuerApi';

        displayName = 'Apisetu Gov Issuer API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovIssuer/apisetu-gov-issuer.svg', dark: 'file:../nodes/ApisetuGovIssuer/apisetu-gov-issuer.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'Your API URL',
                        required: true,
                        placeholder: 'Your API URL',
                        description: 'The base URL of your Apisetu Gov Issuer API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
