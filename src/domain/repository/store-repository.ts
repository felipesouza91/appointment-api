import type { Store, StoreDayConfig } from "../models/store";

type StoreDayConfigInput = Omit<StoreDayConfig, "id">;

export type StoreInputDb = Omit<
  Store,
  "id" | "createdAt" | "updatedAt" | "configurations"
> & {
  configurations?: StoreDayConfigInput[];
};

export interface StoreRepository {
  create(input: StoreInputDb): Promise<Store>;
  findByNameAndUserId(name: string, userId: string): Promise<Store | undefined>;
  findByIdAndEnabled(id: string): Promise<Store | undefined>;
  findByOwnerId(ownerId: string): Promise<Store[]>;
  findByIdAndOwnerId(
    storeId: string,
    ownerId: string,
  ): Promise<Store | undefined>;
  findByNameIgnoreSensitive(name: string): Promise<Store | undefined>;
}
