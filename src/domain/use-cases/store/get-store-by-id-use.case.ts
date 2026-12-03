import { EntityNotFound } from "@src/domain/errors/entity-not-found";
import type { Store } from "@src/domain/models/store";
import type { StoreRepository } from "@src/domain/repository/store-repository";

export interface GetStoreByIdUseCase {
  find(storeId: string, userId: string): Promise<Store>;
}

interface GetStoreByIdUseCaseImplProps {
  storeRepository: StoreRepository;
}

export class GetStoreByIdUseCaseImpl implements GetStoreByIdUseCase {
  private storeRepository: StoreRepository;

  constructor({ storeRepository }: GetStoreByIdUseCaseImplProps) {
    this.storeRepository = storeRepository;
  }

  async find(storeId: string, userId: string): Promise<Store> {
    const result = await this.storeRepository.findByIdAndOwnerId(
      storeId,
      userId,
    );
    if (!result) {
      throw new EntityNotFound("Store not found");
    }
    return result;
  }
}
