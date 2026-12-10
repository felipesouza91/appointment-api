import { diContainer } from "@fastify/awilix";
import { GetAppointmentsUseCaseImpl } from "@src/domain/use-cases/appointments/get-appointment-use-case";
import { CreateUserUseCase } from "@src/domain/use-cases/user/create-user-use-case";
import { SignInUseCase } from "@src/domain/use-cases/user/sign-in-use-case";

import { CreateAppointmentImpl } from "@src/domain/use-cases/appointments/create-appointment-use-case";
import { GetAppointmentByIdImpl } from "@src/domain/use-cases/appointments/get-appointment-by.id";
import { CreateStoreUseCaseImpl } from "@src/domain/use-cases/store/create-store-use-case";
import { GetStoreByIdUseCaseImpl } from "@src/domain/use-cases/store/get-store-by-id-use.case";
import { GetStoreBySlugUseCaseImpl } from "@src/domain/use-cases/store/get-store-by-slug";
import { GetStoreUseCaseImpl } from "@src/domain/use-cases/store/get-store-use-case";
import { GetStorePeriodByIdUseCaseImpl } from "@src/domain/use-cases/store/get-storepriod-by-id-use-case";
import { UserRespositoryImpl } from "@src/infra/db/postgres/user-repository-impl";
import { asClass, Lifetime } from "awilix";
import { AppointmentRepositoryImpl } from "../db/postgres/appointment-repository-impl";
import { StoreRepositoryImpl } from "../db/postgres/store-repository-impl";
import { BunCryptography } from "../protocols/bun-cryptography";
import { JwtToken } from "../protocols/jwt-token";

export interface ContainerInjection {
  dispose: () => void;
}

diContainer.register({
  userRepository: asClass(UserRespositoryImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  appointmentRepository: asClass(AppointmentRepositoryImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  storeRepository: asClass(StoreRepositoryImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  getStorePeriodById: asClass(GetStorePeriodByIdUseCaseImpl, {
    lifetime: Lifetime.SINGLETON,
  }),

  createStoreUseCase: asClass(CreateStoreUseCaseImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  createUserUseCase: asClass(CreateUserUseCase, {
    lifetime: Lifetime.SINGLETON,
  }),
  createAppointmentUseCase: asClass(CreateAppointmentImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  getAppointmentsUseCase: asClass(GetAppointmentsUseCaseImpl, {
    lifetime: Lifetime.SINGLETON,
    dispose: (module) => module.dispose(),
  }),
  getStoreUseCase: asClass(GetStoreUseCaseImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  signInUseCase: asClass(SignInUseCase, {
    lifetime: Lifetime.SINGLETON,
  }),
  getStoreById: asClass(GetStoreByIdUseCaseImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  getStoreBySlug: asClass(GetStoreBySlugUseCaseImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  getAppointmentById: asClass(GetAppointmentByIdImpl, {
    lifetime: Lifetime.SINGLETON,
  }),
  crypto: asClass(BunCryptography, {
    lifetime: Lifetime.SINGLETON,
  }),
  token: asClass(JwtToken, {
    lifetime: Lifetime.SINGLETON,
  }),
});

export default diContainer;
