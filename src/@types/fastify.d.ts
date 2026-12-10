import type { Cryptography } from "@src/domain/protocols/cryptography";
import type { Token } from "@src/domain/protocols/token";
import type { StoreRepository } from "@src/domain/repository/store-repository";
import type { UserRepository } from "@src/domain/repository/user-repository";
import type { CreateAppointmentUseCase } from "@src/domain/use-cases/appointments/create-appointment-use-case";
import type { GetAppointmentById } from "@src/domain/use-cases/appointments/get-appointment-by.id";
import type { GetAppointmentsUseCase } from "@src/domain/use-cases/appointments/get-appointment-use-case";
import type { CreateStoreUseCase } from "@src/domain/use-cases/store/create-store-use-case";
import type { GetStoreByIdUseCase } from "@src/domain/use-cases/store/get-store-by-id-use.case";
import type { GetStoreBySlugUseCase } from "@src/domain/use-cases/store/get-store-by-slug";
import type { GetStoreUseCase } from "@src/domain/use-cases/store/get-store-use-case";
import type { GetStorePeriodByIdUseCase } from "@src/domain/use-cases/store/get-storepriod-by-id-use-case";
import type { CreateUserUseCase } from "@src/domain/use-cases/user/create-user-use-case";
import type { SignInUseCase } from "@src/domain/use-cases/user/sign-in-use-case";
import "fastify";

declare module "fastify" {
  interface FastifyInstance {
    verifyToken: (
      req: FastifyRequest,
      reply: FastifyReply,
      done: HookHandlerDoneFunction,
    ) => void;
  }
  interface FastifyRequest {
    user: string;
  }
}

declare module "@fastify/awilix" {
  interface Cradle {
    getAppointmentsUseCase: GetAppointmentsUseCase;
    createUserUseCase: CreateUserUseCase;
    createAppointmentUseCase: CreateAppointmentUseCase;
    createStoreUseCase: CreateStoreUseCase;
    signInUseCase: SignInUseCase;
    getStoreUseCase: GetStoreUseCase;
    getStorePeriodById: GetStorePeriodByIdUseCase;
    getStoreById: GetStoreByIdUseCase;
    getAppointmentById: GetAppointmentById;
    userRepository: UserRepository;
    appointmentRepository: AppointmentRepository;
    storeRepository: StoreRepository;
    getStoreBySlug: GetStoreBySlugUseCase;
    crypto: Cryptography;
    token: Token;
  }
}
