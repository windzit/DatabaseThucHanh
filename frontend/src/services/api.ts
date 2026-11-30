import type {
  AccountDetailsData,
  ApiResponse,
  DashboardData,
  RecipientDTO,
  TransactionDTO,
  TransactionsPageData,
  UserDTO,
  WalletDTO,
} from '../types/contracts';

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly code: string;
  public readonly fieldErrors?: Record<string, string[]>;

  constructor(
    status: number,
    code: string,
    message: string,
    fieldErrors?: Record<string, string[]>
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {}
): Promise<{ data: T; message?: string }> {
  const headers = new Headers(options.headers);
  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`/api${path}`, {
    ...options,
    headers,
    credentials: 'include',
  });

  const payload = (await response.json().catch(() => null)) as ApiResponse<T> | null;

  if (!response.ok || !payload || !payload.success) {
    throw new ApiClientError(
      response.status,
      payload?.error?.code ?? 'REQUEST_FAILED',
      payload?.error?.message ?? 'Không thể kết nối tới máy chủ.',
      payload?.error?.fieldErrors
    );
  }

  return {
    data: payload.data as T,
    message: payload.message,
  };
}

export const authApi = {
  register(payload: {
    fullName: string;
    username: string;
    email: string;
    password: string;
    confirmPassword: string;
  }) {
    return apiRequest<{ user: UserDTO; wallet: WalletDTO }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  login(payload: { identifier: string; password: string }) {
    return apiRequest<{ user: UserDTO; wallet: WalletDTO }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  logout() {
    return apiRequest<null>('/auth/logout', {
      method: 'POST',
    });
  },

  me() {
    return apiRequest<{ user: UserDTO; wallet: WalletDTO }>('/auth/me');
  },
};

export const bankingApi = {
  dashboard() {
    return apiRequest<DashboardData>('/banking/dashboard');
  },

  account() {
    return apiRequest<AccountDetailsData>('/banking/account');
  },

  publicReceipt(ref: string) {
    return apiRequest<{ items: TransactionDTO[] }>(
      `/banking/public-receipt?ref=${encodeURIComponent(ref)}`
    );
  },

  lookupAccounts(q: string) {
    return apiRequest<{
      items: Array<{
        id: number;
        fullName: string;
        username: string;
        accountNumber: string;
        email: string;
        balance: number;
        createdAt: string;
      }>;
    }>(`/banking/lookup?q=${encodeURIComponent(q)}`);
  },

  transactions(params: {
    search?: string;
    type?: 'ALL' | 'INCOME' | 'EXPENSE';
    page?: number;
    limit?: number;
  }) {
    const searchParams = new URLSearchParams();
    if (params.search) searchParams.set('search', params.search);
    if (params.type) searchParams.set('type', params.type);
    if (params.page) searchParams.set('page', String(params.page));
    if (params.limit) searchParams.set('limit', String(params.limit));
    return apiRequest<TransactionsPageData>(
      `/banking/transactions?${searchParams.toString()}`
    );
  },

  recipients() {
    return apiRequest<{ recipients: RecipientDTO[] }>('/banking/recipients');
  },

  transfer(payload: {
    recipientIdentifier: string;
    amount: number;
    description: string;
  }) {
    return apiRequest<{ wallet: WalletDTO; transaction: TransactionDTO }>(
      '/banking/transfer',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  },

  updateProfile(payload: { fullName: string; email: string; phone: string }) {
    return apiRequest<{ user: UserDTO }>('/banking/profile', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  changePassword(payload: {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }) {
    return apiRequest<null>('/banking/password', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
};
