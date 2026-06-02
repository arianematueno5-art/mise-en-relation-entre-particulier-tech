
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model ActivationToken
 * 
 */
export type ActivationToken = $Result.DefaultSelection<Prisma.$ActivationTokenPayload>
/**
 * Model Utilisateur
 * 
 */
export type Utilisateur = $Result.DefaultSelection<Prisma.$UtilisateurPayload>
/**
 * Model Particulier
 * 
 */
export type Particulier = $Result.DefaultSelection<Prisma.$ParticulierPayload>
/**
 * Model Technicien
 * 
 */
export type Technicien = $Result.DefaultSelection<Prisma.$TechnicienPayload>
/**
 * Model Competence
 * 
 */
export type Competence = $Result.DefaultSelection<Prisma.$CompetencePayload>
/**
 * Model Experience
 * 
 */
export type Experience = $Result.DefaultSelection<Prisma.$ExperiencePayload>
/**
 * Model CategorieIntervention
 * 
 */
export type CategorieIntervention = $Result.DefaultSelection<Prisma.$CategorieInterventionPayload>
/**
 * Model DemandeIntervention
 * 
 */
export type DemandeIntervention = $Result.DefaultSelection<Prisma.$DemandeInterventionPayload>
/**
 * Model Candidature
 * 
 */
export type Candidature = $Result.DefaultSelection<Prisma.$CandidaturePayload>
/**
 * Model Avis
 * 
 */
export type Avis = $Result.DefaultSelection<Prisma.$AvisPayload>
/**
 * Model Signalement
 * 
 */
export type Signalement = $Result.DefaultSelection<Prisma.$SignalementPayload>
/**
 * Model Support
 * 
 */
export type Support = $Result.DefaultSelection<Prisma.$SupportPayload>
/**
 * Model Administrateur
 * 
 */
export type Administrateur = $Result.DefaultSelection<Prisma.$AdministrateurPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  PARTICULIER: 'PARTICULIER',
  TECHNICIEN: 'TECHNICIEN',
  ADMINISTRATEUR: 'ADMINISTRATEUR'
};

export type Role = (typeof Role)[keyof typeof Role]


export const StatutDemande: {
  EN_ATTENTE: 'EN_ATTENTE',
  ACCEPTEE: 'ACCEPTEE',
  EN_COURS: 'EN_COURS',
  TERMINEE: 'TERMINEE',
  ANNULEE: 'ANNULEE'
};

export type StatutDemande = (typeof StatutDemande)[keyof typeof StatutDemande]


export const StatutCandidature: {
  EN_ATTENTE: 'EN_ATTENTE',
  ACCEPTEE: 'ACCEPTEE',
  REFUSEE: 'REFUSEE'
};

export type StatutCandidature = (typeof StatutCandidature)[keyof typeof StatutCandidature]


export const StatutSignalement: {
  EN_ATTENTE: 'EN_ATTENTE',
  TRAITE: 'TRAITE',
  REJETE: 'REJETE'
};

export type StatutSignalement = (typeof StatutSignalement)[keyof typeof StatutSignalement]


export const StatutSupport: {
  OUVERT: 'OUVERT',
  EN_COURS: 'EN_COURS',
  FERME: 'FERME'
};

export type StatutSupport = (typeof StatutSupport)[keyof typeof StatutSupport]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type StatutDemande = $Enums.StatutDemande

export const StatutDemande: typeof $Enums.StatutDemande

export type StatutCandidature = $Enums.StatutCandidature

export const StatutCandidature: typeof $Enums.StatutCandidature

export type StatutSignalement = $Enums.StatutSignalement

export const StatutSignalement: typeof $Enums.StatutSignalement

export type StatutSupport = $Enums.StatutSupport

export const StatutSupport: typeof $Enums.StatutSupport

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.activationToken`: Exposes CRUD operations for the **ActivationToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more ActivationTokens
    * const activationTokens = await prisma.activationToken.findMany()
    * ```
    */
  get activationToken(): Prisma.ActivationTokenDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.utilisateur`: Exposes CRUD operations for the **Utilisateur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Utilisateurs
    * const utilisateurs = await prisma.utilisateur.findMany()
    * ```
    */
  get utilisateur(): Prisma.UtilisateurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.particulier`: Exposes CRUD operations for the **Particulier** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Particuliers
    * const particuliers = await prisma.particulier.findMany()
    * ```
    */
  get particulier(): Prisma.ParticulierDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.technicien`: Exposes CRUD operations for the **Technicien** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Techniciens
    * const techniciens = await prisma.technicien.findMany()
    * ```
    */
  get technicien(): Prisma.TechnicienDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.competence`: Exposes CRUD operations for the **Competence** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Competences
    * const competences = await prisma.competence.findMany()
    * ```
    */
  get competence(): Prisma.CompetenceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.experience`: Exposes CRUD operations for the **Experience** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Experiences
    * const experiences = await prisma.experience.findMany()
    * ```
    */
  get experience(): Prisma.ExperienceDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.categorieIntervention`: Exposes CRUD operations for the **CategorieIntervention** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CategorieInterventions
    * const categorieInterventions = await prisma.categorieIntervention.findMany()
    * ```
    */
  get categorieIntervention(): Prisma.CategorieInterventionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.demandeIntervention`: Exposes CRUD operations for the **DemandeIntervention** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more DemandeInterventions
    * const demandeInterventions = await prisma.demandeIntervention.findMany()
    * ```
    */
  get demandeIntervention(): Prisma.DemandeInterventionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.candidature`: Exposes CRUD operations for the **Candidature** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Candidatures
    * const candidatures = await prisma.candidature.findMany()
    * ```
    */
  get candidature(): Prisma.CandidatureDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.avis`: Exposes CRUD operations for the **Avis** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Avis
    * const avis = await prisma.avis.findMany()
    * ```
    */
  get avis(): Prisma.AvisDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.signalement`: Exposes CRUD operations for the **Signalement** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Signalements
    * const signalements = await prisma.signalement.findMany()
    * ```
    */
  get signalement(): Prisma.SignalementDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.support`: Exposes CRUD operations for the **Support** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Supports
    * const supports = await prisma.support.findMany()
    * ```
    */
  get support(): Prisma.SupportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.administrateur`: Exposes CRUD operations for the **Administrateur** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Administrateurs
    * const administrateurs = await prisma.administrateur.findMany()
    * ```
    */
  get administrateur(): Prisma.AdministrateurDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    ActivationToken: 'ActivationToken',
    Utilisateur: 'Utilisateur',
    Particulier: 'Particulier',
    Technicien: 'Technicien',
    Competence: 'Competence',
    Experience: 'Experience',
    CategorieIntervention: 'CategorieIntervention',
    DemandeIntervention: 'DemandeIntervention',
    Candidature: 'Candidature',
    Avis: 'Avis',
    Signalement: 'Signalement',
    Support: 'Support',
    Administrateur: 'Administrateur'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "activationToken" | "utilisateur" | "particulier" | "technicien" | "competence" | "experience" | "categorieIntervention" | "demandeIntervention" | "candidature" | "avis" | "signalement" | "support" | "administrateur"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      ActivationToken: {
        payload: Prisma.$ActivationTokenPayload<ExtArgs>
        fields: Prisma.ActivationTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ActivationTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ActivationTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>
          }
          findFirst: {
            args: Prisma.ActivationTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ActivationTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>
          }
          findMany: {
            args: Prisma.ActivationTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>[]
          }
          create: {
            args: Prisma.ActivationTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>
          }
          createMany: {
            args: Prisma.ActivationTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ActivationTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>[]
          }
          delete: {
            args: Prisma.ActivationTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>
          }
          update: {
            args: Prisma.ActivationTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>
          }
          deleteMany: {
            args: Prisma.ActivationTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ActivationTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ActivationTokenUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>[]
          }
          upsert: {
            args: Prisma.ActivationTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ActivationTokenPayload>
          }
          aggregate: {
            args: Prisma.ActivationTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateActivationToken>
          }
          groupBy: {
            args: Prisma.ActivationTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<ActivationTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.ActivationTokenCountArgs<ExtArgs>
            result: $Utils.Optional<ActivationTokenCountAggregateOutputType> | number
          }
        }
      }
      Utilisateur: {
        payload: Prisma.$UtilisateurPayload<ExtArgs>
        fields: Prisma.UtilisateurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UtilisateurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UtilisateurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          findFirst: {
            args: Prisma.UtilisateurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UtilisateurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          findMany: {
            args: Prisma.UtilisateurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          create: {
            args: Prisma.UtilisateurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          createMany: {
            args: Prisma.UtilisateurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UtilisateurCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          delete: {
            args: Prisma.UtilisateurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          update: {
            args: Prisma.UtilisateurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          deleteMany: {
            args: Prisma.UtilisateurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UtilisateurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UtilisateurUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[]
          }
          upsert: {
            args: Prisma.UtilisateurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>
          }
          aggregate: {
            args: Prisma.UtilisateurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUtilisateur>
          }
          groupBy: {
            args: Prisma.UtilisateurGroupByArgs<ExtArgs>
            result: $Utils.Optional<UtilisateurGroupByOutputType>[]
          }
          count: {
            args: Prisma.UtilisateurCountArgs<ExtArgs>
            result: $Utils.Optional<UtilisateurCountAggregateOutputType> | number
          }
        }
      }
      Particulier: {
        payload: Prisma.$ParticulierPayload<ExtArgs>
        fields: Prisma.ParticulierFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ParticulierFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ParticulierFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>
          }
          findFirst: {
            args: Prisma.ParticulierFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ParticulierFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>
          }
          findMany: {
            args: Prisma.ParticulierFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>[]
          }
          create: {
            args: Prisma.ParticulierCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>
          }
          createMany: {
            args: Prisma.ParticulierCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ParticulierCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>[]
          }
          delete: {
            args: Prisma.ParticulierDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>
          }
          update: {
            args: Prisma.ParticulierUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>
          }
          deleteMany: {
            args: Prisma.ParticulierDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ParticulierUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ParticulierUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>[]
          }
          upsert: {
            args: Prisma.ParticulierUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ParticulierPayload>
          }
          aggregate: {
            args: Prisma.ParticulierAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateParticulier>
          }
          groupBy: {
            args: Prisma.ParticulierGroupByArgs<ExtArgs>
            result: $Utils.Optional<ParticulierGroupByOutputType>[]
          }
          count: {
            args: Prisma.ParticulierCountArgs<ExtArgs>
            result: $Utils.Optional<ParticulierCountAggregateOutputType> | number
          }
        }
      }
      Technicien: {
        payload: Prisma.$TechnicienPayload<ExtArgs>
        fields: Prisma.TechnicienFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TechnicienFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TechnicienFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>
          }
          findFirst: {
            args: Prisma.TechnicienFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TechnicienFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>
          }
          findMany: {
            args: Prisma.TechnicienFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>[]
          }
          create: {
            args: Prisma.TechnicienCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>
          }
          createMany: {
            args: Prisma.TechnicienCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TechnicienCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>[]
          }
          delete: {
            args: Prisma.TechnicienDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>
          }
          update: {
            args: Prisma.TechnicienUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>
          }
          deleteMany: {
            args: Prisma.TechnicienDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TechnicienUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.TechnicienUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>[]
          }
          upsert: {
            args: Prisma.TechnicienUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TechnicienPayload>
          }
          aggregate: {
            args: Prisma.TechnicienAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTechnicien>
          }
          groupBy: {
            args: Prisma.TechnicienGroupByArgs<ExtArgs>
            result: $Utils.Optional<TechnicienGroupByOutputType>[]
          }
          count: {
            args: Prisma.TechnicienCountArgs<ExtArgs>
            result: $Utils.Optional<TechnicienCountAggregateOutputType> | number
          }
        }
      }
      Competence: {
        payload: Prisma.$CompetencePayload<ExtArgs>
        fields: Prisma.CompetenceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CompetenceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CompetenceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>
          }
          findFirst: {
            args: Prisma.CompetenceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CompetenceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>
          }
          findMany: {
            args: Prisma.CompetenceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>[]
          }
          create: {
            args: Prisma.CompetenceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>
          }
          createMany: {
            args: Prisma.CompetenceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CompetenceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>[]
          }
          delete: {
            args: Prisma.CompetenceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>
          }
          update: {
            args: Prisma.CompetenceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>
          }
          deleteMany: {
            args: Prisma.CompetenceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CompetenceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CompetenceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>[]
          }
          upsert: {
            args: Prisma.CompetenceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CompetencePayload>
          }
          aggregate: {
            args: Prisma.CompetenceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCompetence>
          }
          groupBy: {
            args: Prisma.CompetenceGroupByArgs<ExtArgs>
            result: $Utils.Optional<CompetenceGroupByOutputType>[]
          }
          count: {
            args: Prisma.CompetenceCountArgs<ExtArgs>
            result: $Utils.Optional<CompetenceCountAggregateOutputType> | number
          }
        }
      }
      Experience: {
        payload: Prisma.$ExperiencePayload<ExtArgs>
        fields: Prisma.ExperienceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ExperienceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ExperienceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>
          }
          findFirst: {
            args: Prisma.ExperienceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ExperienceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>
          }
          findMany: {
            args: Prisma.ExperienceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>[]
          }
          create: {
            args: Prisma.ExperienceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>
          }
          createMany: {
            args: Prisma.ExperienceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ExperienceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>[]
          }
          delete: {
            args: Prisma.ExperienceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>
          }
          update: {
            args: Prisma.ExperienceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>
          }
          deleteMany: {
            args: Prisma.ExperienceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ExperienceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.ExperienceUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>[]
          }
          upsert: {
            args: Prisma.ExperienceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ExperiencePayload>
          }
          aggregate: {
            args: Prisma.ExperienceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateExperience>
          }
          groupBy: {
            args: Prisma.ExperienceGroupByArgs<ExtArgs>
            result: $Utils.Optional<ExperienceGroupByOutputType>[]
          }
          count: {
            args: Prisma.ExperienceCountArgs<ExtArgs>
            result: $Utils.Optional<ExperienceCountAggregateOutputType> | number
          }
        }
      }
      CategorieIntervention: {
        payload: Prisma.$CategorieInterventionPayload<ExtArgs>
        fields: Prisma.CategorieInterventionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CategorieInterventionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CategorieInterventionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>
          }
          findFirst: {
            args: Prisma.CategorieInterventionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CategorieInterventionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>
          }
          findMany: {
            args: Prisma.CategorieInterventionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>[]
          }
          create: {
            args: Prisma.CategorieInterventionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>
          }
          createMany: {
            args: Prisma.CategorieInterventionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CategorieInterventionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>[]
          }
          delete: {
            args: Prisma.CategorieInterventionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>
          }
          update: {
            args: Prisma.CategorieInterventionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>
          }
          deleteMany: {
            args: Prisma.CategorieInterventionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CategorieInterventionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CategorieInterventionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>[]
          }
          upsert: {
            args: Prisma.CategorieInterventionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategorieInterventionPayload>
          }
          aggregate: {
            args: Prisma.CategorieInterventionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCategorieIntervention>
          }
          groupBy: {
            args: Prisma.CategorieInterventionGroupByArgs<ExtArgs>
            result: $Utils.Optional<CategorieInterventionGroupByOutputType>[]
          }
          count: {
            args: Prisma.CategorieInterventionCountArgs<ExtArgs>
            result: $Utils.Optional<CategorieInterventionCountAggregateOutputType> | number
          }
        }
      }
      DemandeIntervention: {
        payload: Prisma.$DemandeInterventionPayload<ExtArgs>
        fields: Prisma.DemandeInterventionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.DemandeInterventionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.DemandeInterventionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>
          }
          findFirst: {
            args: Prisma.DemandeInterventionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.DemandeInterventionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>
          }
          findMany: {
            args: Prisma.DemandeInterventionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>[]
          }
          create: {
            args: Prisma.DemandeInterventionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>
          }
          createMany: {
            args: Prisma.DemandeInterventionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.DemandeInterventionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>[]
          }
          delete: {
            args: Prisma.DemandeInterventionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>
          }
          update: {
            args: Prisma.DemandeInterventionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>
          }
          deleteMany: {
            args: Prisma.DemandeInterventionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.DemandeInterventionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.DemandeInterventionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>[]
          }
          upsert: {
            args: Prisma.DemandeInterventionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$DemandeInterventionPayload>
          }
          aggregate: {
            args: Prisma.DemandeInterventionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateDemandeIntervention>
          }
          groupBy: {
            args: Prisma.DemandeInterventionGroupByArgs<ExtArgs>
            result: $Utils.Optional<DemandeInterventionGroupByOutputType>[]
          }
          count: {
            args: Prisma.DemandeInterventionCountArgs<ExtArgs>
            result: $Utils.Optional<DemandeInterventionCountAggregateOutputType> | number
          }
        }
      }
      Candidature: {
        payload: Prisma.$CandidaturePayload<ExtArgs>
        fields: Prisma.CandidatureFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidatureFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidatureFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>
          }
          findFirst: {
            args: Prisma.CandidatureFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidatureFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>
          }
          findMany: {
            args: Prisma.CandidatureFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>[]
          }
          create: {
            args: Prisma.CandidatureCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>
          }
          createMany: {
            args: Prisma.CandidatureCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidatureCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>[]
          }
          delete: {
            args: Prisma.CandidatureDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>
          }
          update: {
            args: Prisma.CandidatureUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>
          }
          deleteMany: {
            args: Prisma.CandidatureDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidatureUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.CandidatureUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>[]
          }
          upsert: {
            args: Prisma.CandidatureUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidaturePayload>
          }
          aggregate: {
            args: Prisma.CandidatureAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidature>
          }
          groupBy: {
            args: Prisma.CandidatureGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidatureGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidatureCountArgs<ExtArgs>
            result: $Utils.Optional<CandidatureCountAggregateOutputType> | number
          }
        }
      }
      Avis: {
        payload: Prisma.$AvisPayload<ExtArgs>
        fields: Prisma.AvisFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AvisFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AvisFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>
          }
          findFirst: {
            args: Prisma.AvisFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AvisFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>
          }
          findMany: {
            args: Prisma.AvisFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>[]
          }
          create: {
            args: Prisma.AvisCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>
          }
          createMany: {
            args: Prisma.AvisCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AvisCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>[]
          }
          delete: {
            args: Prisma.AvisDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>
          }
          update: {
            args: Prisma.AvisUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>
          }
          deleteMany: {
            args: Prisma.AvisDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AvisUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AvisUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>[]
          }
          upsert: {
            args: Prisma.AvisUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AvisPayload>
          }
          aggregate: {
            args: Prisma.AvisAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAvis>
          }
          groupBy: {
            args: Prisma.AvisGroupByArgs<ExtArgs>
            result: $Utils.Optional<AvisGroupByOutputType>[]
          }
          count: {
            args: Prisma.AvisCountArgs<ExtArgs>
            result: $Utils.Optional<AvisCountAggregateOutputType> | number
          }
        }
      }
      Signalement: {
        payload: Prisma.$SignalementPayload<ExtArgs>
        fields: Prisma.SignalementFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SignalementFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SignalementFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>
          }
          findFirst: {
            args: Prisma.SignalementFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SignalementFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>
          }
          findMany: {
            args: Prisma.SignalementFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>[]
          }
          create: {
            args: Prisma.SignalementCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>
          }
          createMany: {
            args: Prisma.SignalementCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SignalementCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>[]
          }
          delete: {
            args: Prisma.SignalementDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>
          }
          update: {
            args: Prisma.SignalementUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>
          }
          deleteMany: {
            args: Prisma.SignalementDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SignalementUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SignalementUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>[]
          }
          upsert: {
            args: Prisma.SignalementUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignalementPayload>
          }
          aggregate: {
            args: Prisma.SignalementAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSignalement>
          }
          groupBy: {
            args: Prisma.SignalementGroupByArgs<ExtArgs>
            result: $Utils.Optional<SignalementGroupByOutputType>[]
          }
          count: {
            args: Prisma.SignalementCountArgs<ExtArgs>
            result: $Utils.Optional<SignalementCountAggregateOutputType> | number
          }
        }
      }
      Support: {
        payload: Prisma.$SupportPayload<ExtArgs>
        fields: Prisma.SupportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SupportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SupportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>
          }
          findFirst: {
            args: Prisma.SupportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SupportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>
          }
          findMany: {
            args: Prisma.SupportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>[]
          }
          create: {
            args: Prisma.SupportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>
          }
          createMany: {
            args: Prisma.SupportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SupportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>[]
          }
          delete: {
            args: Prisma.SupportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>
          }
          update: {
            args: Prisma.SupportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>
          }
          deleteMany: {
            args: Prisma.SupportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SupportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SupportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>[]
          }
          upsert: {
            args: Prisma.SupportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SupportPayload>
          }
          aggregate: {
            args: Prisma.SupportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSupport>
          }
          groupBy: {
            args: Prisma.SupportGroupByArgs<ExtArgs>
            result: $Utils.Optional<SupportGroupByOutputType>[]
          }
          count: {
            args: Prisma.SupportCountArgs<ExtArgs>
            result: $Utils.Optional<SupportCountAggregateOutputType> | number
          }
        }
      }
      Administrateur: {
        payload: Prisma.$AdministrateurPayload<ExtArgs>
        fields: Prisma.AdministrateurFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AdministrateurFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AdministrateurFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>
          }
          findFirst: {
            args: Prisma.AdministrateurFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AdministrateurFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>
          }
          findMany: {
            args: Prisma.AdministrateurFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>[]
          }
          create: {
            args: Prisma.AdministrateurCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>
          }
          createMany: {
            args: Prisma.AdministrateurCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AdministrateurCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>[]
          }
          delete: {
            args: Prisma.AdministrateurDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>
          }
          update: {
            args: Prisma.AdministrateurUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>
          }
          deleteMany: {
            args: Prisma.AdministrateurDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AdministrateurUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AdministrateurUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>[]
          }
          upsert: {
            args: Prisma.AdministrateurUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AdministrateurPayload>
          }
          aggregate: {
            args: Prisma.AdministrateurAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAdministrateur>
          }
          groupBy: {
            args: Prisma.AdministrateurGroupByArgs<ExtArgs>
            result: $Utils.Optional<AdministrateurGroupByOutputType>[]
          }
          count: {
            args: Prisma.AdministrateurCountArgs<ExtArgs>
            result: $Utils.Optional<AdministrateurCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    activationToken?: ActivationTokenOmit
    utilisateur?: UtilisateurOmit
    particulier?: ParticulierOmit
    technicien?: TechnicienOmit
    competence?: CompetenceOmit
    experience?: ExperienceOmit
    categorieIntervention?: CategorieInterventionOmit
    demandeIntervention?: DemandeInterventionOmit
    candidature?: CandidatureOmit
    avis?: AvisOmit
    signalement?: SignalementOmit
    support?: SupportOmit
    administrateur?: AdministrateurOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    activationTokens: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    activationTokens?: boolean | UserCountOutputTypeCountActivationTokensArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountActivationTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ActivationTokenWhereInput
  }


  /**
   * Count Type UtilisateurCountOutputType
   */

  export type UtilisateurCountOutputType = {
    supports: number
  }

  export type UtilisateurCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    supports?: boolean | UtilisateurCountOutputTypeCountSupportsArgs
  }

  // Custom InputTypes
  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UtilisateurCountOutputType
     */
    select?: UtilisateurCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountSupportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupportWhereInput
  }


  /**
   * Count Type ParticulierCountOutputType
   */

  export type ParticulierCountOutputType = {
    demandes: number
    avis: number
    signalements: number
  }

  export type ParticulierCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    demandes?: boolean | ParticulierCountOutputTypeCountDemandesArgs
    avis?: boolean | ParticulierCountOutputTypeCountAvisArgs
    signalements?: boolean | ParticulierCountOutputTypeCountSignalementsArgs
  }

  // Custom InputTypes
  /**
   * ParticulierCountOutputType without action
   */
  export type ParticulierCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ParticulierCountOutputType
     */
    select?: ParticulierCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ParticulierCountOutputType without action
   */
  export type ParticulierCountOutputTypeCountDemandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DemandeInterventionWhereInput
  }

  /**
   * ParticulierCountOutputType without action
   */
  export type ParticulierCountOutputTypeCountAvisArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AvisWhereInput
  }

  /**
   * ParticulierCountOutputType without action
   */
  export type ParticulierCountOutputTypeCountSignalementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SignalementWhereInput
  }


  /**
   * Count Type TechnicienCountOutputType
   */

  export type TechnicienCountOutputType = {
    candidatures: number
    competences: number
    experiences: number
    demandesTraitees: number
  }

  export type TechnicienCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidatures?: boolean | TechnicienCountOutputTypeCountCandidaturesArgs
    competences?: boolean | TechnicienCountOutputTypeCountCompetencesArgs
    experiences?: boolean | TechnicienCountOutputTypeCountExperiencesArgs
    demandesTraitees?: boolean | TechnicienCountOutputTypeCountDemandesTraiteesArgs
  }

  // Custom InputTypes
  /**
   * TechnicienCountOutputType without action
   */
  export type TechnicienCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TechnicienCountOutputType
     */
    select?: TechnicienCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TechnicienCountOutputType without action
   */
  export type TechnicienCountOutputTypeCountCandidaturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidatureWhereInput
  }

  /**
   * TechnicienCountOutputType without action
   */
  export type TechnicienCountOutputTypeCountCompetencesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompetenceWhereInput
  }

  /**
   * TechnicienCountOutputType without action
   */
  export type TechnicienCountOutputTypeCountExperiencesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExperienceWhereInput
  }

  /**
   * TechnicienCountOutputType without action
   */
  export type TechnicienCountOutputTypeCountDemandesTraiteesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DemandeInterventionWhereInput
  }


  /**
   * Count Type CompetenceCountOutputType
   */

  export type CompetenceCountOutputType = {
    techniciens: number
  }

  export type CompetenceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    techniciens?: boolean | CompetenceCountOutputTypeCountTechniciensArgs
  }

  // Custom InputTypes
  /**
   * CompetenceCountOutputType without action
   */
  export type CompetenceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CompetenceCountOutputType
     */
    select?: CompetenceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CompetenceCountOutputType without action
   */
  export type CompetenceCountOutputTypeCountTechniciensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TechnicienWhereInput
  }


  /**
   * Count Type CategorieInterventionCountOutputType
   */

  export type CategorieInterventionCountOutputType = {
    demandes: number
  }

  export type CategorieInterventionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    demandes?: boolean | CategorieInterventionCountOutputTypeCountDemandesArgs
  }

  // Custom InputTypes
  /**
   * CategorieInterventionCountOutputType without action
   */
  export type CategorieInterventionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieInterventionCountOutputType
     */
    select?: CategorieInterventionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CategorieInterventionCountOutputType without action
   */
  export type CategorieInterventionCountOutputTypeCountDemandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DemandeInterventionWhereInput
  }


  /**
   * Count Type DemandeInterventionCountOutputType
   */

  export type DemandeInterventionCountOutputType = {
    candidatures: number
    signalements: number
  }

  export type DemandeInterventionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidatures?: boolean | DemandeInterventionCountOutputTypeCountCandidaturesArgs
    signalements?: boolean | DemandeInterventionCountOutputTypeCountSignalementsArgs
  }

  // Custom InputTypes
  /**
   * DemandeInterventionCountOutputType without action
   */
  export type DemandeInterventionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeInterventionCountOutputType
     */
    select?: DemandeInterventionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * DemandeInterventionCountOutputType without action
   */
  export type DemandeInterventionCountOutputTypeCountCandidaturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidatureWhereInput
  }

  /**
   * DemandeInterventionCountOutputType without action
   */
  export type DemandeInterventionCountOutputTypeCountSignalementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SignalementWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    firstName: string | null
    lastName: string | null
    isVerified: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    email: string | null
    password: string | null
    firstName: string | null
    lastName: string | null
    isVerified: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    email: number
    password: number
    firstName: number
    lastName: number
    isVerified: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    email?: true
    password?: true
    firstName?: true
    lastName?: true
    isVerified?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    email?: true
    password?: true
    firstName?: true
    lastName?: true
    isVerified?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    email?: true
    password?: true
    firstName?: true
    lastName?: true
    isVerified?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    email: string
    password: string
    firstName: string | null
    lastName: string | null
    isVerified: boolean
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    isVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    activationTokens?: boolean | User$activationTokensArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    isVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    isVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    email?: boolean
    password?: boolean
    firstName?: boolean
    lastName?: boolean
    isVerified?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "email" | "password" | "firstName" | "lastName" | "isVerified" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    activationTokens?: boolean | User$activationTokensArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      activationTokens: Prisma.$ActivationTokenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      email: string
      password: string
      firstName: string | null
      lastName: string | null
      isVerified: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    activationTokens<T extends User$activationTokensArgs<ExtArgs> = {}>(args?: Subset<T, User$activationTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly password: FieldRef<"User", 'String'>
    readonly firstName: FieldRef<"User", 'String'>
    readonly lastName: FieldRef<"User", 'String'>
    readonly isVerified: FieldRef<"User", 'Boolean'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.activationTokens
   */
  export type User$activationTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    where?: ActivationTokenWhereInput
    orderBy?: ActivationTokenOrderByWithRelationInput | ActivationTokenOrderByWithRelationInput[]
    cursor?: ActivationTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ActivationTokenScalarFieldEnum | ActivationTokenScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model ActivationToken
   */

  export type AggregateActivationToken = {
    _count: ActivationTokenCountAggregateOutputType | null
    _min: ActivationTokenMinAggregateOutputType | null
    _max: ActivationTokenMaxAggregateOutputType | null
  }

  export type ActivationTokenMinAggregateOutputType = {
    id: string | null
    token: string | null
    userId: string | null
    used: boolean | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type ActivationTokenMaxAggregateOutputType = {
    id: string | null
    token: string | null
    userId: string | null
    used: boolean | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type ActivationTokenCountAggregateOutputType = {
    id: number
    token: number
    userId: number
    used: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type ActivationTokenMinAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    used?: true
    expiresAt?: true
    createdAt?: true
  }

  export type ActivationTokenMaxAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    used?: true
    expiresAt?: true
    createdAt?: true
  }

  export type ActivationTokenCountAggregateInputType = {
    id?: true
    token?: true
    userId?: true
    used?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type ActivationTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivationToken to aggregate.
     */
    where?: ActivationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivationTokens to fetch.
     */
    orderBy?: ActivationTokenOrderByWithRelationInput | ActivationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ActivationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned ActivationTokens
    **/
    _count?: true | ActivationTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ActivationTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ActivationTokenMaxAggregateInputType
  }

  export type GetActivationTokenAggregateType<T extends ActivationTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateActivationToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateActivationToken[P]>
      : GetScalarType<T[P], AggregateActivationToken[P]>
  }




  export type ActivationTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ActivationTokenWhereInput
    orderBy?: ActivationTokenOrderByWithAggregationInput | ActivationTokenOrderByWithAggregationInput[]
    by: ActivationTokenScalarFieldEnum[] | ActivationTokenScalarFieldEnum
    having?: ActivationTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ActivationTokenCountAggregateInputType | true
    _min?: ActivationTokenMinAggregateInputType
    _max?: ActivationTokenMaxAggregateInputType
  }

  export type ActivationTokenGroupByOutputType = {
    id: string
    token: string
    userId: string
    used: boolean
    expiresAt: Date
    createdAt: Date
    _count: ActivationTokenCountAggregateOutputType | null
    _min: ActivationTokenMinAggregateOutputType | null
    _max: ActivationTokenMaxAggregateOutputType | null
  }

  type GetActivationTokenGroupByPayload<T extends ActivationTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ActivationTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ActivationTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ActivationTokenGroupByOutputType[P]>
            : GetScalarType<T[P], ActivationTokenGroupByOutputType[P]>
        }
      >
    >


  export type ActivationTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    used?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["activationToken"]>

  export type ActivationTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    used?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["activationToken"]>

  export type ActivationTokenSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    token?: boolean
    userId?: boolean
    used?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["activationToken"]>

  export type ActivationTokenSelectScalar = {
    id?: boolean
    token?: boolean
    userId?: boolean
    used?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type ActivationTokenOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "token" | "userId" | "used" | "expiresAt" | "createdAt", ExtArgs["result"]["activationToken"]>
  export type ActivationTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ActivationTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type ActivationTokenIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $ActivationTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "ActivationToken"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      token: string
      userId: string
      used: boolean
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["activationToken"]>
    composites: {}
  }

  type ActivationTokenGetPayload<S extends boolean | null | undefined | ActivationTokenDefaultArgs> = $Result.GetResult<Prisma.$ActivationTokenPayload, S>

  type ActivationTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ActivationTokenFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ActivationTokenCountAggregateInputType | true
    }

  export interface ActivationTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['ActivationToken'], meta: { name: 'ActivationToken' } }
    /**
     * Find zero or one ActivationToken that matches the filter.
     * @param {ActivationTokenFindUniqueArgs} args - Arguments to find a ActivationToken
     * @example
     * // Get one ActivationToken
     * const activationToken = await prisma.activationToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ActivationTokenFindUniqueArgs>(args: SelectSubset<T, ActivationTokenFindUniqueArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one ActivationToken that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ActivationTokenFindUniqueOrThrowArgs} args - Arguments to find a ActivationToken
     * @example
     * // Get one ActivationToken
     * const activationToken = await prisma.activationToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ActivationTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, ActivationTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ActivationToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivationTokenFindFirstArgs} args - Arguments to find a ActivationToken
     * @example
     * // Get one ActivationToken
     * const activationToken = await prisma.activationToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ActivationTokenFindFirstArgs>(args?: SelectSubset<T, ActivationTokenFindFirstArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first ActivationToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivationTokenFindFirstOrThrowArgs} args - Arguments to find a ActivationToken
     * @example
     * // Get one ActivationToken
     * const activationToken = await prisma.activationToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ActivationTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, ActivationTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more ActivationTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivationTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ActivationTokens
     * const activationTokens = await prisma.activationToken.findMany()
     * 
     * // Get first 10 ActivationTokens
     * const activationTokens = await prisma.activationToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const activationTokenWithIdOnly = await prisma.activationToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ActivationTokenFindManyArgs>(args?: SelectSubset<T, ActivationTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a ActivationToken.
     * @param {ActivationTokenCreateArgs} args - Arguments to create a ActivationToken.
     * @example
     * // Create one ActivationToken
     * const ActivationToken = await prisma.activationToken.create({
     *   data: {
     *     // ... data to create a ActivationToken
     *   }
     * })
     * 
     */
    create<T extends ActivationTokenCreateArgs>(args: SelectSubset<T, ActivationTokenCreateArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many ActivationTokens.
     * @param {ActivationTokenCreateManyArgs} args - Arguments to create many ActivationTokens.
     * @example
     * // Create many ActivationTokens
     * const activationToken = await prisma.activationToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ActivationTokenCreateManyArgs>(args?: SelectSubset<T, ActivationTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many ActivationTokens and returns the data saved in the database.
     * @param {ActivationTokenCreateManyAndReturnArgs} args - Arguments to create many ActivationTokens.
     * @example
     * // Create many ActivationTokens
     * const activationToken = await prisma.activationToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many ActivationTokens and only return the `id`
     * const activationTokenWithIdOnly = await prisma.activationToken.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ActivationTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, ActivationTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a ActivationToken.
     * @param {ActivationTokenDeleteArgs} args - Arguments to delete one ActivationToken.
     * @example
     * // Delete one ActivationToken
     * const ActivationToken = await prisma.activationToken.delete({
     *   where: {
     *     // ... filter to delete one ActivationToken
     *   }
     * })
     * 
     */
    delete<T extends ActivationTokenDeleteArgs>(args: SelectSubset<T, ActivationTokenDeleteArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one ActivationToken.
     * @param {ActivationTokenUpdateArgs} args - Arguments to update one ActivationToken.
     * @example
     * // Update one ActivationToken
     * const activationToken = await prisma.activationToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ActivationTokenUpdateArgs>(args: SelectSubset<T, ActivationTokenUpdateArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more ActivationTokens.
     * @param {ActivationTokenDeleteManyArgs} args - Arguments to filter ActivationTokens to delete.
     * @example
     * // Delete a few ActivationTokens
     * const { count } = await prisma.activationToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ActivationTokenDeleteManyArgs>(args?: SelectSubset<T, ActivationTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ActivationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivationTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ActivationTokens
     * const activationToken = await prisma.activationToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ActivationTokenUpdateManyArgs>(args: SelectSubset<T, ActivationTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more ActivationTokens and returns the data updated in the database.
     * @param {ActivationTokenUpdateManyAndReturnArgs} args - Arguments to update many ActivationTokens.
     * @example
     * // Update many ActivationTokens
     * const activationToken = await prisma.activationToken.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more ActivationTokens and only return the `id`
     * const activationTokenWithIdOnly = await prisma.activationToken.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ActivationTokenUpdateManyAndReturnArgs>(args: SelectSubset<T, ActivationTokenUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one ActivationToken.
     * @param {ActivationTokenUpsertArgs} args - Arguments to update or create a ActivationToken.
     * @example
     * // Update or create a ActivationToken
     * const activationToken = await prisma.activationToken.upsert({
     *   create: {
     *     // ... data to create a ActivationToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ActivationToken we want to update
     *   }
     * })
     */
    upsert<T extends ActivationTokenUpsertArgs>(args: SelectSubset<T, ActivationTokenUpsertArgs<ExtArgs>>): Prisma__ActivationTokenClient<$Result.GetResult<Prisma.$ActivationTokenPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of ActivationTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivationTokenCountArgs} args - Arguments to filter ActivationTokens to count.
     * @example
     * // Count the number of ActivationTokens
     * const count = await prisma.activationToken.count({
     *   where: {
     *     // ... the filter for the ActivationTokens we want to count
     *   }
     * })
    **/
    count<T extends ActivationTokenCountArgs>(
      args?: Subset<T, ActivationTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ActivationTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a ActivationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivationTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ActivationTokenAggregateArgs>(args: Subset<T, ActivationTokenAggregateArgs>): Prisma.PrismaPromise<GetActivationTokenAggregateType<T>>

    /**
     * Group by ActivationToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ActivationTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ActivationTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ActivationTokenGroupByArgs['orderBy'] }
        : { orderBy?: ActivationTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ActivationTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetActivationTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the ActivationToken model
   */
  readonly fields: ActivationTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for ActivationToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ActivationTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the ActivationToken model
   */
  interface ActivationTokenFieldRefs {
    readonly id: FieldRef<"ActivationToken", 'String'>
    readonly token: FieldRef<"ActivationToken", 'String'>
    readonly userId: FieldRef<"ActivationToken", 'String'>
    readonly used: FieldRef<"ActivationToken", 'Boolean'>
    readonly expiresAt: FieldRef<"ActivationToken", 'DateTime'>
    readonly createdAt: FieldRef<"ActivationToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * ActivationToken findUnique
   */
  export type ActivationTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * Filter, which ActivationToken to fetch.
     */
    where: ActivationTokenWhereUniqueInput
  }

  /**
   * ActivationToken findUniqueOrThrow
   */
  export type ActivationTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * Filter, which ActivationToken to fetch.
     */
    where: ActivationTokenWhereUniqueInput
  }

  /**
   * ActivationToken findFirst
   */
  export type ActivationTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * Filter, which ActivationToken to fetch.
     */
    where?: ActivationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivationTokens to fetch.
     */
    orderBy?: ActivationTokenOrderByWithRelationInput | ActivationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivationTokens.
     */
    cursor?: ActivationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivationTokens.
     */
    distinct?: ActivationTokenScalarFieldEnum | ActivationTokenScalarFieldEnum[]
  }

  /**
   * ActivationToken findFirstOrThrow
   */
  export type ActivationTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * Filter, which ActivationToken to fetch.
     */
    where?: ActivationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivationTokens to fetch.
     */
    orderBy?: ActivationTokenOrderByWithRelationInput | ActivationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for ActivationTokens.
     */
    cursor?: ActivationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivationTokens.
     */
    distinct?: ActivationTokenScalarFieldEnum | ActivationTokenScalarFieldEnum[]
  }

  /**
   * ActivationToken findMany
   */
  export type ActivationTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * Filter, which ActivationTokens to fetch.
     */
    where?: ActivationTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of ActivationTokens to fetch.
     */
    orderBy?: ActivationTokenOrderByWithRelationInput | ActivationTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing ActivationTokens.
     */
    cursor?: ActivationTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` ActivationTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` ActivationTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of ActivationTokens.
     */
    distinct?: ActivationTokenScalarFieldEnum | ActivationTokenScalarFieldEnum[]
  }

  /**
   * ActivationToken create
   */
  export type ActivationTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a ActivationToken.
     */
    data: XOR<ActivationTokenCreateInput, ActivationTokenUncheckedCreateInput>
  }

  /**
   * ActivationToken createMany
   */
  export type ActivationTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many ActivationTokens.
     */
    data: ActivationTokenCreateManyInput | ActivationTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * ActivationToken createManyAndReturn
   */
  export type ActivationTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * The data used to create many ActivationTokens.
     */
    data: ActivationTokenCreateManyInput | ActivationTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * ActivationToken update
   */
  export type ActivationTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a ActivationToken.
     */
    data: XOR<ActivationTokenUpdateInput, ActivationTokenUncheckedUpdateInput>
    /**
     * Choose, which ActivationToken to update.
     */
    where: ActivationTokenWhereUniqueInput
  }

  /**
   * ActivationToken updateMany
   */
  export type ActivationTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update ActivationTokens.
     */
    data: XOR<ActivationTokenUpdateManyMutationInput, ActivationTokenUncheckedUpdateManyInput>
    /**
     * Filter which ActivationTokens to update
     */
    where?: ActivationTokenWhereInput
    /**
     * Limit how many ActivationTokens to update.
     */
    limit?: number
  }

  /**
   * ActivationToken updateManyAndReturn
   */
  export type ActivationTokenUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * The data used to update ActivationTokens.
     */
    data: XOR<ActivationTokenUpdateManyMutationInput, ActivationTokenUncheckedUpdateManyInput>
    /**
     * Filter which ActivationTokens to update
     */
    where?: ActivationTokenWhereInput
    /**
     * Limit how many ActivationTokens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * ActivationToken upsert
   */
  export type ActivationTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the ActivationToken to update in case it exists.
     */
    where: ActivationTokenWhereUniqueInput
    /**
     * In case the ActivationToken found by the `where` argument doesn't exist, create a new ActivationToken with this data.
     */
    create: XOR<ActivationTokenCreateInput, ActivationTokenUncheckedCreateInput>
    /**
     * In case the ActivationToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ActivationTokenUpdateInput, ActivationTokenUncheckedUpdateInput>
  }

  /**
   * ActivationToken delete
   */
  export type ActivationTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
    /**
     * Filter which ActivationToken to delete.
     */
    where: ActivationTokenWhereUniqueInput
  }

  /**
   * ActivationToken deleteMany
   */
  export type ActivationTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which ActivationTokens to delete
     */
    where?: ActivationTokenWhereInput
    /**
     * Limit how many ActivationTokens to delete.
     */
    limit?: number
  }

  /**
   * ActivationToken without action
   */
  export type ActivationTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ActivationToken
     */
    select?: ActivationTokenSelect<ExtArgs> | null
    /**
     * Omit specific fields from the ActivationToken
     */
    omit?: ActivationTokenOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ActivationTokenInclude<ExtArgs> | null
  }


  /**
   * Model Utilisateur
   */

  export type AggregateUtilisateur = {
    _count: UtilisateurCountAggregateOutputType | null
    _min: UtilisateurMinAggregateOutputType | null
    _max: UtilisateurMaxAggregateOutputType | null
  }

  export type UtilisateurMinAggregateOutputType = {
    id: string | null
    nom: string | null
    email: string | null
    motDePasse: string | null
    numTel: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UtilisateurMaxAggregateOutputType = {
    id: string | null
    nom: string | null
    email: string | null
    motDePasse: string | null
    numTel: string | null
    role: $Enums.Role | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UtilisateurCountAggregateOutputType = {
    id: number
    nom: number
    email: number
    motDePasse: number
    numTel: number
    role: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UtilisateurMinAggregateInputType = {
    id?: true
    nom?: true
    email?: true
    motDePasse?: true
    numTel?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UtilisateurMaxAggregateInputType = {
    id?: true
    nom?: true
    email?: true
    motDePasse?: true
    numTel?: true
    role?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UtilisateurCountAggregateInputType = {
    id?: true
    nom?: true
    email?: true
    motDePasse?: true
    numTel?: true
    role?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UtilisateurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateur to aggregate.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Utilisateurs
    **/
    _count?: true | UtilisateurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UtilisateurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UtilisateurMaxAggregateInputType
  }

  export type GetUtilisateurAggregateType<T extends UtilisateurAggregateArgs> = {
        [P in keyof T & keyof AggregateUtilisateur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUtilisateur[P]>
      : GetScalarType<T[P], AggregateUtilisateur[P]>
  }




  export type UtilisateurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UtilisateurWhereInput
    orderBy?: UtilisateurOrderByWithAggregationInput | UtilisateurOrderByWithAggregationInput[]
    by: UtilisateurScalarFieldEnum[] | UtilisateurScalarFieldEnum
    having?: UtilisateurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UtilisateurCountAggregateInputType | true
    _min?: UtilisateurMinAggregateInputType
    _max?: UtilisateurMaxAggregateInputType
  }

  export type UtilisateurGroupByOutputType = {
    id: string
    nom: string
    email: string
    motDePasse: string
    numTel: string | null
    role: $Enums.Role
    createdAt: Date
    updatedAt: Date
    _count: UtilisateurCountAggregateOutputType | null
    _min: UtilisateurMinAggregateOutputType | null
    _max: UtilisateurMaxAggregateOutputType | null
  }

  type GetUtilisateurGroupByPayload<T extends UtilisateurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UtilisateurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UtilisateurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>
            : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>
        }
      >
    >


  export type UtilisateurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    email?: boolean
    motDePasse?: boolean
    numTel?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    particulier?: boolean | Utilisateur$particulierArgs<ExtArgs>
    technicien?: boolean | Utilisateur$technicienArgs<ExtArgs>
    administrateur?: boolean | Utilisateur$administrateurArgs<ExtArgs>
    supports?: boolean | Utilisateur$supportsArgs<ExtArgs>
    _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    email?: boolean
    motDePasse?: boolean
    numTel?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nom?: boolean
    email?: boolean
    motDePasse?: boolean
    numTel?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["utilisateur"]>

  export type UtilisateurSelectScalar = {
    id?: boolean
    nom?: boolean
    email?: boolean
    motDePasse?: boolean
    numTel?: boolean
    role?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UtilisateurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nom" | "email" | "motDePasse" | "numTel" | "role" | "createdAt" | "updatedAt", ExtArgs["result"]["utilisateur"]>
  export type UtilisateurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | Utilisateur$particulierArgs<ExtArgs>
    technicien?: boolean | Utilisateur$technicienArgs<ExtArgs>
    administrateur?: boolean | Utilisateur$administrateurArgs<ExtArgs>
    supports?: boolean | Utilisateur$supportsArgs<ExtArgs>
    _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UtilisateurIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UtilisateurIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UtilisateurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Utilisateur"
    objects: {
      particulier: Prisma.$ParticulierPayload<ExtArgs> | null
      technicien: Prisma.$TechnicienPayload<ExtArgs> | null
      administrateur: Prisma.$AdministrateurPayload<ExtArgs> | null
      supports: Prisma.$SupportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nom: string
      email: string
      motDePasse: string
      numTel: string | null
      role: $Enums.Role
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["utilisateur"]>
    composites: {}
  }

  type UtilisateurGetPayload<S extends boolean | null | undefined | UtilisateurDefaultArgs> = $Result.GetResult<Prisma.$UtilisateurPayload, S>

  type UtilisateurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UtilisateurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UtilisateurCountAggregateInputType | true
    }

  export interface UtilisateurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Utilisateur'], meta: { name: 'Utilisateur' } }
    /**
     * Find zero or one Utilisateur that matches the filter.
     * @param {UtilisateurFindUniqueArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UtilisateurFindUniqueArgs>(args: SelectSubset<T, UtilisateurFindUniqueArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Utilisateur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UtilisateurFindUniqueOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UtilisateurFindUniqueOrThrowArgs>(args: SelectSubset<T, UtilisateurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Utilisateur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UtilisateurFindFirstArgs>(args?: SelectSubset<T, UtilisateurFindFirstArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Utilisateur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UtilisateurFindFirstOrThrowArgs>(args?: SelectSubset<T, UtilisateurFindFirstOrThrowArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Utilisateurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany()
     * 
     * // Get first 10 Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UtilisateurFindManyArgs>(args?: SelectSubset<T, UtilisateurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Utilisateur.
     * @param {UtilisateurCreateArgs} args - Arguments to create a Utilisateur.
     * @example
     * // Create one Utilisateur
     * const Utilisateur = await prisma.utilisateur.create({
     *   data: {
     *     // ... data to create a Utilisateur
     *   }
     * })
     * 
     */
    create<T extends UtilisateurCreateArgs>(args: SelectSubset<T, UtilisateurCreateArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Utilisateurs.
     * @param {UtilisateurCreateManyArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UtilisateurCreateManyArgs>(args?: SelectSubset<T, UtilisateurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Utilisateurs and returns the data saved in the database.
     * @param {UtilisateurCreateManyAndReturnArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UtilisateurCreateManyAndReturnArgs>(args?: SelectSubset<T, UtilisateurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Utilisateur.
     * @param {UtilisateurDeleteArgs} args - Arguments to delete one Utilisateur.
     * @example
     * // Delete one Utilisateur
     * const Utilisateur = await prisma.utilisateur.delete({
     *   where: {
     *     // ... filter to delete one Utilisateur
     *   }
     * })
     * 
     */
    delete<T extends UtilisateurDeleteArgs>(args: SelectSubset<T, UtilisateurDeleteArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Utilisateur.
     * @param {UtilisateurUpdateArgs} args - Arguments to update one Utilisateur.
     * @example
     * // Update one Utilisateur
     * const utilisateur = await prisma.utilisateur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UtilisateurUpdateArgs>(args: SelectSubset<T, UtilisateurUpdateArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Utilisateurs.
     * @param {UtilisateurDeleteManyArgs} args - Arguments to filter Utilisateurs to delete.
     * @example
     * // Delete a few Utilisateurs
     * const { count } = await prisma.utilisateur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UtilisateurDeleteManyArgs>(args?: SelectSubset<T, UtilisateurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UtilisateurUpdateManyArgs>(args: SelectSubset<T, UtilisateurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Utilisateurs and returns the data updated in the database.
     * @param {UtilisateurUpdateManyAndReturnArgs} args - Arguments to update many Utilisateurs.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UtilisateurUpdateManyAndReturnArgs>(args: SelectSubset<T, UtilisateurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Utilisateur.
     * @param {UtilisateurUpsertArgs} args - Arguments to update or create a Utilisateur.
     * @example
     * // Update or create a Utilisateur
     * const utilisateur = await prisma.utilisateur.upsert({
     *   create: {
     *     // ... data to create a Utilisateur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Utilisateur we want to update
     *   }
     * })
     */
    upsert<T extends UtilisateurUpsertArgs>(args: SelectSubset<T, UtilisateurUpsertArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurCountArgs} args - Arguments to filter Utilisateurs to count.
     * @example
     * // Count the number of Utilisateurs
     * const count = await prisma.utilisateur.count({
     *   where: {
     *     // ... the filter for the Utilisateurs we want to count
     *   }
     * })
    **/
    count<T extends UtilisateurCountArgs>(
      args?: Subset<T, UtilisateurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UtilisateurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UtilisateurAggregateArgs>(args: Subset<T, UtilisateurAggregateArgs>): Prisma.PrismaPromise<GetUtilisateurAggregateType<T>>

    /**
     * Group by Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UtilisateurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UtilisateurGroupByArgs['orderBy'] }
        : { orderBy?: UtilisateurGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UtilisateurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUtilisateurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Utilisateur model
   */
  readonly fields: UtilisateurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Utilisateur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UtilisateurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    particulier<T extends Utilisateur$particulierArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$particulierArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    technicien<T extends Utilisateur$technicienArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$technicienArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    administrateur<T extends Utilisateur$administrateurArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$administrateurArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    supports<T extends Utilisateur$supportsArgs<ExtArgs> = {}>(args?: Subset<T, Utilisateur$supportsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Utilisateur model
   */
  interface UtilisateurFieldRefs {
    readonly id: FieldRef<"Utilisateur", 'String'>
    readonly nom: FieldRef<"Utilisateur", 'String'>
    readonly email: FieldRef<"Utilisateur", 'String'>
    readonly motDePasse: FieldRef<"Utilisateur", 'String'>
    readonly numTel: FieldRef<"Utilisateur", 'String'>
    readonly role: FieldRef<"Utilisateur", 'Role'>
    readonly createdAt: FieldRef<"Utilisateur", 'DateTime'>
    readonly updatedAt: FieldRef<"Utilisateur", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Utilisateur findUnique
   */
  export type UtilisateurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur findUniqueOrThrow
   */
  export type UtilisateurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur findFirst
   */
  export type UtilisateurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur findFirstOrThrow
   */
  export type UtilisateurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur findMany
   */
  export type UtilisateurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter, which Utilisateurs to fetch.
     */
    where?: UtilisateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?: UtilisateurOrderByWithRelationInput | UtilisateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Utilisateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[]
  }

  /**
   * Utilisateur create
   */
  export type UtilisateurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The data needed to create a Utilisateur.
     */
    data: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>
  }

  /**
   * Utilisateur createMany
   */
  export type UtilisateurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Utilisateur createManyAndReturn
   */
  export type UtilisateurCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Utilisateur update
   */
  export type UtilisateurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The data needed to update a Utilisateur.
     */
    data: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>
    /**
     * Choose, which Utilisateur to update.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur updateMany
   */
  export type UtilisateurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<UtilisateurUpdateManyMutationInput, UtilisateurUncheckedUpdateManyInput>
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number
  }

  /**
   * Utilisateur updateManyAndReturn
   */
  export type UtilisateurUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<UtilisateurUpdateManyMutationInput, UtilisateurUncheckedUpdateManyInput>
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number
  }

  /**
   * Utilisateur upsert
   */
  export type UtilisateurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * The filter to search for the Utilisateur to update in case it exists.
     */
    where: UtilisateurWhereUniqueInput
    /**
     * In case the Utilisateur found by the `where` argument doesn't exist, create a new Utilisateur with this data.
     */
    create: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>
    /**
     * In case the Utilisateur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>
  }

  /**
   * Utilisateur delete
   */
  export type UtilisateurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
    /**
     * Filter which Utilisateur to delete.
     */
    where: UtilisateurWhereUniqueInput
  }

  /**
   * Utilisateur deleteMany
   */
  export type UtilisateurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Utilisateurs to delete
     */
    where?: UtilisateurWhereInput
    /**
     * Limit how many Utilisateurs to delete.
     */
    limit?: number
  }

  /**
   * Utilisateur.particulier
   */
  export type Utilisateur$particulierArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    where?: ParticulierWhereInput
  }

  /**
   * Utilisateur.technicien
   */
  export type Utilisateur$technicienArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    where?: TechnicienWhereInput
  }

  /**
   * Utilisateur.administrateur
   */
  export type Utilisateur$administrateurArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    where?: AdministrateurWhereInput
  }

  /**
   * Utilisateur.supports
   */
  export type Utilisateur$supportsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    where?: SupportWhereInput
    orderBy?: SupportOrderByWithRelationInput | SupportOrderByWithRelationInput[]
    cursor?: SupportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SupportScalarFieldEnum | SupportScalarFieldEnum[]
  }

  /**
   * Utilisateur without action
   */
  export type UtilisateurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null
  }


  /**
   * Model Particulier
   */

  export type AggregateParticulier = {
    _count: ParticulierCountAggregateOutputType | null
    _min: ParticulierMinAggregateOutputType | null
    _max: ParticulierMaxAggregateOutputType | null
  }

  export type ParticulierMinAggregateOutputType = {
    id: string | null
    utilisateurId: string | null
  }

  export type ParticulierMaxAggregateOutputType = {
    id: string | null
    utilisateurId: string | null
  }

  export type ParticulierCountAggregateOutputType = {
    id: number
    utilisateurId: number
    _all: number
  }


  export type ParticulierMinAggregateInputType = {
    id?: true
    utilisateurId?: true
  }

  export type ParticulierMaxAggregateInputType = {
    id?: true
    utilisateurId?: true
  }

  export type ParticulierCountAggregateInputType = {
    id?: true
    utilisateurId?: true
    _all?: true
  }

  export type ParticulierAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Particulier to aggregate.
     */
    where?: ParticulierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Particuliers to fetch.
     */
    orderBy?: ParticulierOrderByWithRelationInput | ParticulierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ParticulierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Particuliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Particuliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Particuliers
    **/
    _count?: true | ParticulierCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ParticulierMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ParticulierMaxAggregateInputType
  }

  export type GetParticulierAggregateType<T extends ParticulierAggregateArgs> = {
        [P in keyof T & keyof AggregateParticulier]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateParticulier[P]>
      : GetScalarType<T[P], AggregateParticulier[P]>
  }




  export type ParticulierGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ParticulierWhereInput
    orderBy?: ParticulierOrderByWithAggregationInput | ParticulierOrderByWithAggregationInput[]
    by: ParticulierScalarFieldEnum[] | ParticulierScalarFieldEnum
    having?: ParticulierScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ParticulierCountAggregateInputType | true
    _min?: ParticulierMinAggregateInputType
    _max?: ParticulierMaxAggregateInputType
  }

  export type ParticulierGroupByOutputType = {
    id: string
    utilisateurId: string
    _count: ParticulierCountAggregateOutputType | null
    _min: ParticulierMinAggregateOutputType | null
    _max: ParticulierMaxAggregateOutputType | null
  }

  type GetParticulierGroupByPayload<T extends ParticulierGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ParticulierGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ParticulierGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ParticulierGroupByOutputType[P]>
            : GetScalarType<T[P], ParticulierGroupByOutputType[P]>
        }
      >
    >


  export type ParticulierSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    demandes?: boolean | Particulier$demandesArgs<ExtArgs>
    avis?: boolean | Particulier$avisArgs<ExtArgs>
    signalements?: boolean | Particulier$signalementsArgs<ExtArgs>
    _count?: boolean | ParticulierCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["particulier"]>

  export type ParticulierSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["particulier"]>

  export type ParticulierSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["particulier"]>

  export type ParticulierSelectScalar = {
    id?: boolean
    utilisateurId?: boolean
  }

  export type ParticulierOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "utilisateurId", ExtArgs["result"]["particulier"]>
  export type ParticulierInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    demandes?: boolean | Particulier$demandesArgs<ExtArgs>
    avis?: boolean | Particulier$avisArgs<ExtArgs>
    signalements?: boolean | Particulier$signalementsArgs<ExtArgs>
    _count?: boolean | ParticulierCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ParticulierIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type ParticulierIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $ParticulierPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Particulier"
    objects: {
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs>
      demandes: Prisma.$DemandeInterventionPayload<ExtArgs>[]
      avis: Prisma.$AvisPayload<ExtArgs>[]
      signalements: Prisma.$SignalementPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      utilisateurId: string
    }, ExtArgs["result"]["particulier"]>
    composites: {}
  }

  type ParticulierGetPayload<S extends boolean | null | undefined | ParticulierDefaultArgs> = $Result.GetResult<Prisma.$ParticulierPayload, S>

  type ParticulierCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ParticulierFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ParticulierCountAggregateInputType | true
    }

  export interface ParticulierDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Particulier'], meta: { name: 'Particulier' } }
    /**
     * Find zero or one Particulier that matches the filter.
     * @param {ParticulierFindUniqueArgs} args - Arguments to find a Particulier
     * @example
     * // Get one Particulier
     * const particulier = await prisma.particulier.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ParticulierFindUniqueArgs>(args: SelectSubset<T, ParticulierFindUniqueArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Particulier that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ParticulierFindUniqueOrThrowArgs} args - Arguments to find a Particulier
     * @example
     * // Get one Particulier
     * const particulier = await prisma.particulier.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ParticulierFindUniqueOrThrowArgs>(args: SelectSubset<T, ParticulierFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Particulier that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParticulierFindFirstArgs} args - Arguments to find a Particulier
     * @example
     * // Get one Particulier
     * const particulier = await prisma.particulier.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ParticulierFindFirstArgs>(args?: SelectSubset<T, ParticulierFindFirstArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Particulier that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParticulierFindFirstOrThrowArgs} args - Arguments to find a Particulier
     * @example
     * // Get one Particulier
     * const particulier = await prisma.particulier.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ParticulierFindFirstOrThrowArgs>(args?: SelectSubset<T, ParticulierFindFirstOrThrowArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Particuliers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParticulierFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Particuliers
     * const particuliers = await prisma.particulier.findMany()
     * 
     * // Get first 10 Particuliers
     * const particuliers = await prisma.particulier.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const particulierWithIdOnly = await prisma.particulier.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ParticulierFindManyArgs>(args?: SelectSubset<T, ParticulierFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Particulier.
     * @param {ParticulierCreateArgs} args - Arguments to create a Particulier.
     * @example
     * // Create one Particulier
     * const Particulier = await prisma.particulier.create({
     *   data: {
     *     // ... data to create a Particulier
     *   }
     * })
     * 
     */
    create<T extends ParticulierCreateArgs>(args: SelectSubset<T, ParticulierCreateArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Particuliers.
     * @param {ParticulierCreateManyArgs} args - Arguments to create many Particuliers.
     * @example
     * // Create many Particuliers
     * const particulier = await prisma.particulier.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ParticulierCreateManyArgs>(args?: SelectSubset<T, ParticulierCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Particuliers and returns the data saved in the database.
     * @param {ParticulierCreateManyAndReturnArgs} args - Arguments to create many Particuliers.
     * @example
     * // Create many Particuliers
     * const particulier = await prisma.particulier.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Particuliers and only return the `id`
     * const particulierWithIdOnly = await prisma.particulier.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ParticulierCreateManyAndReturnArgs>(args?: SelectSubset<T, ParticulierCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Particulier.
     * @param {ParticulierDeleteArgs} args - Arguments to delete one Particulier.
     * @example
     * // Delete one Particulier
     * const Particulier = await prisma.particulier.delete({
     *   where: {
     *     // ... filter to delete one Particulier
     *   }
     * })
     * 
     */
    delete<T extends ParticulierDeleteArgs>(args: SelectSubset<T, ParticulierDeleteArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Particulier.
     * @param {ParticulierUpdateArgs} args - Arguments to update one Particulier.
     * @example
     * // Update one Particulier
     * const particulier = await prisma.particulier.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ParticulierUpdateArgs>(args: SelectSubset<T, ParticulierUpdateArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Particuliers.
     * @param {ParticulierDeleteManyArgs} args - Arguments to filter Particuliers to delete.
     * @example
     * // Delete a few Particuliers
     * const { count } = await prisma.particulier.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ParticulierDeleteManyArgs>(args?: SelectSubset<T, ParticulierDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Particuliers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParticulierUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Particuliers
     * const particulier = await prisma.particulier.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ParticulierUpdateManyArgs>(args: SelectSubset<T, ParticulierUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Particuliers and returns the data updated in the database.
     * @param {ParticulierUpdateManyAndReturnArgs} args - Arguments to update many Particuliers.
     * @example
     * // Update many Particuliers
     * const particulier = await prisma.particulier.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Particuliers and only return the `id`
     * const particulierWithIdOnly = await prisma.particulier.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ParticulierUpdateManyAndReturnArgs>(args: SelectSubset<T, ParticulierUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Particulier.
     * @param {ParticulierUpsertArgs} args - Arguments to update or create a Particulier.
     * @example
     * // Update or create a Particulier
     * const particulier = await prisma.particulier.upsert({
     *   create: {
     *     // ... data to create a Particulier
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Particulier we want to update
     *   }
     * })
     */
    upsert<T extends ParticulierUpsertArgs>(args: SelectSubset<T, ParticulierUpsertArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Particuliers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParticulierCountArgs} args - Arguments to filter Particuliers to count.
     * @example
     * // Count the number of Particuliers
     * const count = await prisma.particulier.count({
     *   where: {
     *     // ... the filter for the Particuliers we want to count
     *   }
     * })
    **/
    count<T extends ParticulierCountArgs>(
      args?: Subset<T, ParticulierCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ParticulierCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Particulier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParticulierAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ParticulierAggregateArgs>(args: Subset<T, ParticulierAggregateArgs>): Prisma.PrismaPromise<GetParticulierAggregateType<T>>

    /**
     * Group by Particulier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ParticulierGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ParticulierGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ParticulierGroupByArgs['orderBy'] }
        : { orderBy?: ParticulierGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ParticulierGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetParticulierGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Particulier model
   */
  readonly fields: ParticulierFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Particulier.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ParticulierClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    utilisateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    demandes<T extends Particulier$demandesArgs<ExtArgs> = {}>(args?: Subset<T, Particulier$demandesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    avis<T extends Particulier$avisArgs<ExtArgs> = {}>(args?: Subset<T, Particulier$avisArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    signalements<T extends Particulier$signalementsArgs<ExtArgs> = {}>(args?: Subset<T, Particulier$signalementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Particulier model
   */
  interface ParticulierFieldRefs {
    readonly id: FieldRef<"Particulier", 'String'>
    readonly utilisateurId: FieldRef<"Particulier", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Particulier findUnique
   */
  export type ParticulierFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * Filter, which Particulier to fetch.
     */
    where: ParticulierWhereUniqueInput
  }

  /**
   * Particulier findUniqueOrThrow
   */
  export type ParticulierFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * Filter, which Particulier to fetch.
     */
    where: ParticulierWhereUniqueInput
  }

  /**
   * Particulier findFirst
   */
  export type ParticulierFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * Filter, which Particulier to fetch.
     */
    where?: ParticulierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Particuliers to fetch.
     */
    orderBy?: ParticulierOrderByWithRelationInput | ParticulierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Particuliers.
     */
    cursor?: ParticulierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Particuliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Particuliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Particuliers.
     */
    distinct?: ParticulierScalarFieldEnum | ParticulierScalarFieldEnum[]
  }

  /**
   * Particulier findFirstOrThrow
   */
  export type ParticulierFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * Filter, which Particulier to fetch.
     */
    where?: ParticulierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Particuliers to fetch.
     */
    orderBy?: ParticulierOrderByWithRelationInput | ParticulierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Particuliers.
     */
    cursor?: ParticulierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Particuliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Particuliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Particuliers.
     */
    distinct?: ParticulierScalarFieldEnum | ParticulierScalarFieldEnum[]
  }

  /**
   * Particulier findMany
   */
  export type ParticulierFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * Filter, which Particuliers to fetch.
     */
    where?: ParticulierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Particuliers to fetch.
     */
    orderBy?: ParticulierOrderByWithRelationInput | ParticulierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Particuliers.
     */
    cursor?: ParticulierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Particuliers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Particuliers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Particuliers.
     */
    distinct?: ParticulierScalarFieldEnum | ParticulierScalarFieldEnum[]
  }

  /**
   * Particulier create
   */
  export type ParticulierCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * The data needed to create a Particulier.
     */
    data: XOR<ParticulierCreateInput, ParticulierUncheckedCreateInput>
  }

  /**
   * Particulier createMany
   */
  export type ParticulierCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Particuliers.
     */
    data: ParticulierCreateManyInput | ParticulierCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Particulier createManyAndReturn
   */
  export type ParticulierCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * The data used to create many Particuliers.
     */
    data: ParticulierCreateManyInput | ParticulierCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Particulier update
   */
  export type ParticulierUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * The data needed to update a Particulier.
     */
    data: XOR<ParticulierUpdateInput, ParticulierUncheckedUpdateInput>
    /**
     * Choose, which Particulier to update.
     */
    where: ParticulierWhereUniqueInput
  }

  /**
   * Particulier updateMany
   */
  export type ParticulierUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Particuliers.
     */
    data: XOR<ParticulierUpdateManyMutationInput, ParticulierUncheckedUpdateManyInput>
    /**
     * Filter which Particuliers to update
     */
    where?: ParticulierWhereInput
    /**
     * Limit how many Particuliers to update.
     */
    limit?: number
  }

  /**
   * Particulier updateManyAndReturn
   */
  export type ParticulierUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * The data used to update Particuliers.
     */
    data: XOR<ParticulierUpdateManyMutationInput, ParticulierUncheckedUpdateManyInput>
    /**
     * Filter which Particuliers to update
     */
    where?: ParticulierWhereInput
    /**
     * Limit how many Particuliers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Particulier upsert
   */
  export type ParticulierUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * The filter to search for the Particulier to update in case it exists.
     */
    where: ParticulierWhereUniqueInput
    /**
     * In case the Particulier found by the `where` argument doesn't exist, create a new Particulier with this data.
     */
    create: XOR<ParticulierCreateInput, ParticulierUncheckedCreateInput>
    /**
     * In case the Particulier was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ParticulierUpdateInput, ParticulierUncheckedUpdateInput>
  }

  /**
   * Particulier delete
   */
  export type ParticulierDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
    /**
     * Filter which Particulier to delete.
     */
    where: ParticulierWhereUniqueInput
  }

  /**
   * Particulier deleteMany
   */
  export type ParticulierDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Particuliers to delete
     */
    where?: ParticulierWhereInput
    /**
     * Limit how many Particuliers to delete.
     */
    limit?: number
  }

  /**
   * Particulier.demandes
   */
  export type Particulier$demandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    where?: DemandeInterventionWhereInput
    orderBy?: DemandeInterventionOrderByWithRelationInput | DemandeInterventionOrderByWithRelationInput[]
    cursor?: DemandeInterventionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DemandeInterventionScalarFieldEnum | DemandeInterventionScalarFieldEnum[]
  }

  /**
   * Particulier.avis
   */
  export type Particulier$avisArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    where?: AvisWhereInput
    orderBy?: AvisOrderByWithRelationInput | AvisOrderByWithRelationInput[]
    cursor?: AvisWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AvisScalarFieldEnum | AvisScalarFieldEnum[]
  }

  /**
   * Particulier.signalements
   */
  export type Particulier$signalementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    where?: SignalementWhereInput
    orderBy?: SignalementOrderByWithRelationInput | SignalementOrderByWithRelationInput[]
    cursor?: SignalementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SignalementScalarFieldEnum | SignalementScalarFieldEnum[]
  }

  /**
   * Particulier without action
   */
  export type ParticulierDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Particulier
     */
    select?: ParticulierSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Particulier
     */
    omit?: ParticulierOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ParticulierInclude<ExtArgs> | null
  }


  /**
   * Model Technicien
   */

  export type AggregateTechnicien = {
    _count: TechnicienCountAggregateOutputType | null
    _avg: TechnicienAvgAggregateOutputType | null
    _sum: TechnicienSumAggregateOutputType | null
    _min: TechnicienMinAggregateOutputType | null
    _max: TechnicienMaxAggregateOutputType | null
  }

  export type TechnicienAvgAggregateOutputType = {
    tarifHoraire: number | null
  }

  export type TechnicienSumAggregateOutputType = {
    tarifHoraire: number | null
  }

  export type TechnicienMinAggregateOutputType = {
    id: string | null
    tarifHoraire: number | null
    disponibilite: boolean | null
    adresse: string | null
    photoProfil: string | null
    statutTech: string | null
    cniRecto: string | null
    cniVerso: string | null
    dateInscription: Date | null
    utilisateurId: string | null
    createdAt: Date | null
  }

  export type TechnicienMaxAggregateOutputType = {
    id: string | null
    tarifHoraire: number | null
    disponibilite: boolean | null
    adresse: string | null
    photoProfil: string | null
    statutTech: string | null
    cniRecto: string | null
    cniVerso: string | null
    dateInscription: Date | null
    utilisateurId: string | null
    createdAt: Date | null
  }

  export type TechnicienCountAggregateOutputType = {
    id: number
    tarifHoraire: number
    disponibilite: number
    adresse: number
    photoProfil: number
    statutTech: number
    cniRecto: number
    cniVerso: number
    dateInscription: number
    utilisateurId: number
    createdAt: number
    _all: number
  }


  export type TechnicienAvgAggregateInputType = {
    tarifHoraire?: true
  }

  export type TechnicienSumAggregateInputType = {
    tarifHoraire?: true
  }

  export type TechnicienMinAggregateInputType = {
    id?: true
    tarifHoraire?: true
    disponibilite?: true
    adresse?: true
    photoProfil?: true
    statutTech?: true
    cniRecto?: true
    cniVerso?: true
    dateInscription?: true
    utilisateurId?: true
    createdAt?: true
  }

  export type TechnicienMaxAggregateInputType = {
    id?: true
    tarifHoraire?: true
    disponibilite?: true
    adresse?: true
    photoProfil?: true
    statutTech?: true
    cniRecto?: true
    cniVerso?: true
    dateInscription?: true
    utilisateurId?: true
    createdAt?: true
  }

  export type TechnicienCountAggregateInputType = {
    id?: true
    tarifHoraire?: true
    disponibilite?: true
    adresse?: true
    photoProfil?: true
    statutTech?: true
    cniRecto?: true
    cniVerso?: true
    dateInscription?: true
    utilisateurId?: true
    createdAt?: true
    _all?: true
  }

  export type TechnicienAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Technicien to aggregate.
     */
    where?: TechnicienWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Techniciens to fetch.
     */
    orderBy?: TechnicienOrderByWithRelationInput | TechnicienOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TechnicienWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Techniciens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Techniciens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Techniciens
    **/
    _count?: true | TechnicienCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TechnicienAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TechnicienSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TechnicienMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TechnicienMaxAggregateInputType
  }

  export type GetTechnicienAggregateType<T extends TechnicienAggregateArgs> = {
        [P in keyof T & keyof AggregateTechnicien]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTechnicien[P]>
      : GetScalarType<T[P], AggregateTechnicien[P]>
  }




  export type TechnicienGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TechnicienWhereInput
    orderBy?: TechnicienOrderByWithAggregationInput | TechnicienOrderByWithAggregationInput[]
    by: TechnicienScalarFieldEnum[] | TechnicienScalarFieldEnum
    having?: TechnicienScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TechnicienCountAggregateInputType | true
    _avg?: TechnicienAvgAggregateInputType
    _sum?: TechnicienSumAggregateInputType
    _min?: TechnicienMinAggregateInputType
    _max?: TechnicienMaxAggregateInputType
  }

  export type TechnicienGroupByOutputType = {
    id: string
    tarifHoraire: number | null
    disponibilite: boolean
    adresse: string | null
    photoProfil: string | null
    statutTech: string | null
    cniRecto: string | null
    cniVerso: string | null
    dateInscription: Date
    utilisateurId: string
    createdAt: Date
    _count: TechnicienCountAggregateOutputType | null
    _avg: TechnicienAvgAggregateOutputType | null
    _sum: TechnicienSumAggregateOutputType | null
    _min: TechnicienMinAggregateOutputType | null
    _max: TechnicienMaxAggregateOutputType | null
  }

  type GetTechnicienGroupByPayload<T extends TechnicienGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TechnicienGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TechnicienGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TechnicienGroupByOutputType[P]>
            : GetScalarType<T[P], TechnicienGroupByOutputType[P]>
        }
      >
    >


  export type TechnicienSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tarifHoraire?: boolean
    disponibilite?: boolean
    adresse?: boolean
    photoProfil?: boolean
    statutTech?: boolean
    cniRecto?: boolean
    cniVerso?: boolean
    dateInscription?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    candidatures?: boolean | Technicien$candidaturesArgs<ExtArgs>
    competences?: boolean | Technicien$competencesArgs<ExtArgs>
    experiences?: boolean | Technicien$experiencesArgs<ExtArgs>
    demandesTraitees?: boolean | Technicien$demandesTraiteesArgs<ExtArgs>
    _count?: boolean | TechnicienCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["technicien"]>

  export type TechnicienSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tarifHoraire?: boolean
    disponibilite?: boolean
    adresse?: boolean
    photoProfil?: boolean
    statutTech?: boolean
    cniRecto?: boolean
    cniVerso?: boolean
    dateInscription?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["technicien"]>

  export type TechnicienSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    tarifHoraire?: boolean
    disponibilite?: boolean
    adresse?: boolean
    photoProfil?: boolean
    statutTech?: boolean
    cniRecto?: boolean
    cniVerso?: boolean
    dateInscription?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["technicien"]>

  export type TechnicienSelectScalar = {
    id?: boolean
    tarifHoraire?: boolean
    disponibilite?: boolean
    adresse?: boolean
    photoProfil?: boolean
    statutTech?: boolean
    cniRecto?: boolean
    cniVerso?: boolean
    dateInscription?: boolean
    utilisateurId?: boolean
    createdAt?: boolean
  }

  export type TechnicienOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "tarifHoraire" | "disponibilite" | "adresse" | "photoProfil" | "statutTech" | "cniRecto" | "cniVerso" | "dateInscription" | "utilisateurId" | "createdAt", ExtArgs["result"]["technicien"]>
  export type TechnicienInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
    candidatures?: boolean | Technicien$candidaturesArgs<ExtArgs>
    competences?: boolean | Technicien$competencesArgs<ExtArgs>
    experiences?: boolean | Technicien$experiencesArgs<ExtArgs>
    demandesTraitees?: boolean | Technicien$demandesTraiteesArgs<ExtArgs>
    _count?: boolean | TechnicienCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TechnicienIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type TechnicienIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $TechnicienPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Technicien"
    objects: {
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs>
      candidatures: Prisma.$CandidaturePayload<ExtArgs>[]
      competences: Prisma.$CompetencePayload<ExtArgs>[]
      experiences: Prisma.$ExperiencePayload<ExtArgs>[]
      demandesTraitees: Prisma.$DemandeInterventionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      tarifHoraire: number | null
      disponibilite: boolean
      adresse: string | null
      photoProfil: string | null
      statutTech: string | null
      cniRecto: string | null
      cniVerso: string | null
      dateInscription: Date
      utilisateurId: string
      createdAt: Date
    }, ExtArgs["result"]["technicien"]>
    composites: {}
  }

  type TechnicienGetPayload<S extends boolean | null | undefined | TechnicienDefaultArgs> = $Result.GetResult<Prisma.$TechnicienPayload, S>

  type TechnicienCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<TechnicienFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: TechnicienCountAggregateInputType | true
    }

  export interface TechnicienDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Technicien'], meta: { name: 'Technicien' } }
    /**
     * Find zero or one Technicien that matches the filter.
     * @param {TechnicienFindUniqueArgs} args - Arguments to find a Technicien
     * @example
     * // Get one Technicien
     * const technicien = await prisma.technicien.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TechnicienFindUniqueArgs>(args: SelectSubset<T, TechnicienFindUniqueArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Technicien that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TechnicienFindUniqueOrThrowArgs} args - Arguments to find a Technicien
     * @example
     * // Get one Technicien
     * const technicien = await prisma.technicien.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TechnicienFindUniqueOrThrowArgs>(args: SelectSubset<T, TechnicienFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Technicien that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicienFindFirstArgs} args - Arguments to find a Technicien
     * @example
     * // Get one Technicien
     * const technicien = await prisma.technicien.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TechnicienFindFirstArgs>(args?: SelectSubset<T, TechnicienFindFirstArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Technicien that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicienFindFirstOrThrowArgs} args - Arguments to find a Technicien
     * @example
     * // Get one Technicien
     * const technicien = await prisma.technicien.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TechnicienFindFirstOrThrowArgs>(args?: SelectSubset<T, TechnicienFindFirstOrThrowArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Techniciens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicienFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Techniciens
     * const techniciens = await prisma.technicien.findMany()
     * 
     * // Get first 10 Techniciens
     * const techniciens = await prisma.technicien.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const technicienWithIdOnly = await prisma.technicien.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TechnicienFindManyArgs>(args?: SelectSubset<T, TechnicienFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Technicien.
     * @param {TechnicienCreateArgs} args - Arguments to create a Technicien.
     * @example
     * // Create one Technicien
     * const Technicien = await prisma.technicien.create({
     *   data: {
     *     // ... data to create a Technicien
     *   }
     * })
     * 
     */
    create<T extends TechnicienCreateArgs>(args: SelectSubset<T, TechnicienCreateArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Techniciens.
     * @param {TechnicienCreateManyArgs} args - Arguments to create many Techniciens.
     * @example
     * // Create many Techniciens
     * const technicien = await prisma.technicien.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TechnicienCreateManyArgs>(args?: SelectSubset<T, TechnicienCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Techniciens and returns the data saved in the database.
     * @param {TechnicienCreateManyAndReturnArgs} args - Arguments to create many Techniciens.
     * @example
     * // Create many Techniciens
     * const technicien = await prisma.technicien.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Techniciens and only return the `id`
     * const technicienWithIdOnly = await prisma.technicien.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TechnicienCreateManyAndReturnArgs>(args?: SelectSubset<T, TechnicienCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Technicien.
     * @param {TechnicienDeleteArgs} args - Arguments to delete one Technicien.
     * @example
     * // Delete one Technicien
     * const Technicien = await prisma.technicien.delete({
     *   where: {
     *     // ... filter to delete one Technicien
     *   }
     * })
     * 
     */
    delete<T extends TechnicienDeleteArgs>(args: SelectSubset<T, TechnicienDeleteArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Technicien.
     * @param {TechnicienUpdateArgs} args - Arguments to update one Technicien.
     * @example
     * // Update one Technicien
     * const technicien = await prisma.technicien.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TechnicienUpdateArgs>(args: SelectSubset<T, TechnicienUpdateArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Techniciens.
     * @param {TechnicienDeleteManyArgs} args - Arguments to filter Techniciens to delete.
     * @example
     * // Delete a few Techniciens
     * const { count } = await prisma.technicien.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TechnicienDeleteManyArgs>(args?: SelectSubset<T, TechnicienDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Techniciens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicienUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Techniciens
     * const technicien = await prisma.technicien.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TechnicienUpdateManyArgs>(args: SelectSubset<T, TechnicienUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Techniciens and returns the data updated in the database.
     * @param {TechnicienUpdateManyAndReturnArgs} args - Arguments to update many Techniciens.
     * @example
     * // Update many Techniciens
     * const technicien = await prisma.technicien.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Techniciens and only return the `id`
     * const technicienWithIdOnly = await prisma.technicien.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends TechnicienUpdateManyAndReturnArgs>(args: SelectSubset<T, TechnicienUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Technicien.
     * @param {TechnicienUpsertArgs} args - Arguments to update or create a Technicien.
     * @example
     * // Update or create a Technicien
     * const technicien = await prisma.technicien.upsert({
     *   create: {
     *     // ... data to create a Technicien
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Technicien we want to update
     *   }
     * })
     */
    upsert<T extends TechnicienUpsertArgs>(args: SelectSubset<T, TechnicienUpsertArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Techniciens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicienCountArgs} args - Arguments to filter Techniciens to count.
     * @example
     * // Count the number of Techniciens
     * const count = await prisma.technicien.count({
     *   where: {
     *     // ... the filter for the Techniciens we want to count
     *   }
     * })
    **/
    count<T extends TechnicienCountArgs>(
      args?: Subset<T, TechnicienCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TechnicienCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Technicien.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicienAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TechnicienAggregateArgs>(args: Subset<T, TechnicienAggregateArgs>): Prisma.PrismaPromise<GetTechnicienAggregateType<T>>

    /**
     * Group by Technicien.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TechnicienGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TechnicienGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TechnicienGroupByArgs['orderBy'] }
        : { orderBy?: TechnicienGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TechnicienGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTechnicienGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Technicien model
   */
  readonly fields: TechnicienFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Technicien.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TechnicienClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    utilisateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    candidatures<T extends Technicien$candidaturesArgs<ExtArgs> = {}>(args?: Subset<T, Technicien$candidaturesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    competences<T extends Technicien$competencesArgs<ExtArgs> = {}>(args?: Subset<T, Technicien$competencesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    experiences<T extends Technicien$experiencesArgs<ExtArgs> = {}>(args?: Subset<T, Technicien$experiencesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    demandesTraitees<T extends Technicien$demandesTraiteesArgs<ExtArgs> = {}>(args?: Subset<T, Technicien$demandesTraiteesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Technicien model
   */
  interface TechnicienFieldRefs {
    readonly id: FieldRef<"Technicien", 'String'>
    readonly tarifHoraire: FieldRef<"Technicien", 'Float'>
    readonly disponibilite: FieldRef<"Technicien", 'Boolean'>
    readonly adresse: FieldRef<"Technicien", 'String'>
    readonly photoProfil: FieldRef<"Technicien", 'String'>
    readonly statutTech: FieldRef<"Technicien", 'String'>
    readonly cniRecto: FieldRef<"Technicien", 'String'>
    readonly cniVerso: FieldRef<"Technicien", 'String'>
    readonly dateInscription: FieldRef<"Technicien", 'DateTime'>
    readonly utilisateurId: FieldRef<"Technicien", 'String'>
    readonly createdAt: FieldRef<"Technicien", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Technicien findUnique
   */
  export type TechnicienFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * Filter, which Technicien to fetch.
     */
    where: TechnicienWhereUniqueInput
  }

  /**
   * Technicien findUniqueOrThrow
   */
  export type TechnicienFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * Filter, which Technicien to fetch.
     */
    where: TechnicienWhereUniqueInput
  }

  /**
   * Technicien findFirst
   */
  export type TechnicienFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * Filter, which Technicien to fetch.
     */
    where?: TechnicienWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Techniciens to fetch.
     */
    orderBy?: TechnicienOrderByWithRelationInput | TechnicienOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Techniciens.
     */
    cursor?: TechnicienWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Techniciens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Techniciens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Techniciens.
     */
    distinct?: TechnicienScalarFieldEnum | TechnicienScalarFieldEnum[]
  }

  /**
   * Technicien findFirstOrThrow
   */
  export type TechnicienFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * Filter, which Technicien to fetch.
     */
    where?: TechnicienWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Techniciens to fetch.
     */
    orderBy?: TechnicienOrderByWithRelationInput | TechnicienOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Techniciens.
     */
    cursor?: TechnicienWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Techniciens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Techniciens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Techniciens.
     */
    distinct?: TechnicienScalarFieldEnum | TechnicienScalarFieldEnum[]
  }

  /**
   * Technicien findMany
   */
  export type TechnicienFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * Filter, which Techniciens to fetch.
     */
    where?: TechnicienWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Techniciens to fetch.
     */
    orderBy?: TechnicienOrderByWithRelationInput | TechnicienOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Techniciens.
     */
    cursor?: TechnicienWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Techniciens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Techniciens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Techniciens.
     */
    distinct?: TechnicienScalarFieldEnum | TechnicienScalarFieldEnum[]
  }

  /**
   * Technicien create
   */
  export type TechnicienCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * The data needed to create a Technicien.
     */
    data: XOR<TechnicienCreateInput, TechnicienUncheckedCreateInput>
  }

  /**
   * Technicien createMany
   */
  export type TechnicienCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Techniciens.
     */
    data: TechnicienCreateManyInput | TechnicienCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Technicien createManyAndReturn
   */
  export type TechnicienCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * The data used to create many Techniciens.
     */
    data: TechnicienCreateManyInput | TechnicienCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Technicien update
   */
  export type TechnicienUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * The data needed to update a Technicien.
     */
    data: XOR<TechnicienUpdateInput, TechnicienUncheckedUpdateInput>
    /**
     * Choose, which Technicien to update.
     */
    where: TechnicienWhereUniqueInput
  }

  /**
   * Technicien updateMany
   */
  export type TechnicienUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Techniciens.
     */
    data: XOR<TechnicienUpdateManyMutationInput, TechnicienUncheckedUpdateManyInput>
    /**
     * Filter which Techniciens to update
     */
    where?: TechnicienWhereInput
    /**
     * Limit how many Techniciens to update.
     */
    limit?: number
  }

  /**
   * Technicien updateManyAndReturn
   */
  export type TechnicienUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * The data used to update Techniciens.
     */
    data: XOR<TechnicienUpdateManyMutationInput, TechnicienUncheckedUpdateManyInput>
    /**
     * Filter which Techniciens to update
     */
    where?: TechnicienWhereInput
    /**
     * Limit how many Techniciens to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Technicien upsert
   */
  export type TechnicienUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * The filter to search for the Technicien to update in case it exists.
     */
    where: TechnicienWhereUniqueInput
    /**
     * In case the Technicien found by the `where` argument doesn't exist, create a new Technicien with this data.
     */
    create: XOR<TechnicienCreateInput, TechnicienUncheckedCreateInput>
    /**
     * In case the Technicien was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TechnicienUpdateInput, TechnicienUncheckedUpdateInput>
  }

  /**
   * Technicien delete
   */
  export type TechnicienDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    /**
     * Filter which Technicien to delete.
     */
    where: TechnicienWhereUniqueInput
  }

  /**
   * Technicien deleteMany
   */
  export type TechnicienDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Techniciens to delete
     */
    where?: TechnicienWhereInput
    /**
     * Limit how many Techniciens to delete.
     */
    limit?: number
  }

  /**
   * Technicien.candidatures
   */
  export type Technicien$candidaturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    where?: CandidatureWhereInput
    orderBy?: CandidatureOrderByWithRelationInput | CandidatureOrderByWithRelationInput[]
    cursor?: CandidatureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CandidatureScalarFieldEnum | CandidatureScalarFieldEnum[]
  }

  /**
   * Technicien.competences
   */
  export type Technicien$competencesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    where?: CompetenceWhereInput
    orderBy?: CompetenceOrderByWithRelationInput | CompetenceOrderByWithRelationInput[]
    cursor?: CompetenceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CompetenceScalarFieldEnum | CompetenceScalarFieldEnum[]
  }

  /**
   * Technicien.experiences
   */
  export type Technicien$experiencesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    where?: ExperienceWhereInput
    orderBy?: ExperienceOrderByWithRelationInput | ExperienceOrderByWithRelationInput[]
    cursor?: ExperienceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ExperienceScalarFieldEnum | ExperienceScalarFieldEnum[]
  }

  /**
   * Technicien.demandesTraitees
   */
  export type Technicien$demandesTraiteesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    where?: DemandeInterventionWhereInput
    orderBy?: DemandeInterventionOrderByWithRelationInput | DemandeInterventionOrderByWithRelationInput[]
    cursor?: DemandeInterventionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DemandeInterventionScalarFieldEnum | DemandeInterventionScalarFieldEnum[]
  }

  /**
   * Technicien without action
   */
  export type TechnicienDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
  }


  /**
   * Model Competence
   */

  export type AggregateCompetence = {
    _count: CompetenceCountAggregateOutputType | null
    _min: CompetenceMinAggregateOutputType | null
    _max: CompetenceMaxAggregateOutputType | null
  }

  export type CompetenceMinAggregateOutputType = {
    id: string | null
    description: string | null
    niveau: string | null
    categorie: string | null
  }

  export type CompetenceMaxAggregateOutputType = {
    id: string | null
    description: string | null
    niveau: string | null
    categorie: string | null
  }

  export type CompetenceCountAggregateOutputType = {
    id: number
    description: number
    niveau: number
    categorie: number
    _all: number
  }


  export type CompetenceMinAggregateInputType = {
    id?: true
    description?: true
    niveau?: true
    categorie?: true
  }

  export type CompetenceMaxAggregateInputType = {
    id?: true
    description?: true
    niveau?: true
    categorie?: true
  }

  export type CompetenceCountAggregateInputType = {
    id?: true
    description?: true
    niveau?: true
    categorie?: true
    _all?: true
  }

  export type CompetenceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Competence to aggregate.
     */
    where?: CompetenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Competences to fetch.
     */
    orderBy?: CompetenceOrderByWithRelationInput | CompetenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CompetenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Competences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Competences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Competences
    **/
    _count?: true | CompetenceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CompetenceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CompetenceMaxAggregateInputType
  }

  export type GetCompetenceAggregateType<T extends CompetenceAggregateArgs> = {
        [P in keyof T & keyof AggregateCompetence]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCompetence[P]>
      : GetScalarType<T[P], AggregateCompetence[P]>
  }




  export type CompetenceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CompetenceWhereInput
    orderBy?: CompetenceOrderByWithAggregationInput | CompetenceOrderByWithAggregationInput[]
    by: CompetenceScalarFieldEnum[] | CompetenceScalarFieldEnum
    having?: CompetenceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CompetenceCountAggregateInputType | true
    _min?: CompetenceMinAggregateInputType
    _max?: CompetenceMaxAggregateInputType
  }

  export type CompetenceGroupByOutputType = {
    id: string
    description: string
    niveau: string
    categorie: string
    _count: CompetenceCountAggregateOutputType | null
    _min: CompetenceMinAggregateOutputType | null
    _max: CompetenceMaxAggregateOutputType | null
  }

  type GetCompetenceGroupByPayload<T extends CompetenceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CompetenceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CompetenceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CompetenceGroupByOutputType[P]>
            : GetScalarType<T[P], CompetenceGroupByOutputType[P]>
        }
      >
    >


  export type CompetenceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    niveau?: boolean
    categorie?: boolean
    techniciens?: boolean | Competence$techniciensArgs<ExtArgs>
    _count?: boolean | CompetenceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["competence"]>

  export type CompetenceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    niveau?: boolean
    categorie?: boolean
  }, ExtArgs["result"]["competence"]>

  export type CompetenceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    niveau?: boolean
    categorie?: boolean
  }, ExtArgs["result"]["competence"]>

  export type CompetenceSelectScalar = {
    id?: boolean
    description?: boolean
    niveau?: boolean
    categorie?: boolean
  }

  export type CompetenceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "description" | "niveau" | "categorie", ExtArgs["result"]["competence"]>
  export type CompetenceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    techniciens?: boolean | Competence$techniciensArgs<ExtArgs>
    _count?: boolean | CompetenceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CompetenceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CompetenceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CompetencePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Competence"
    objects: {
      techniciens: Prisma.$TechnicienPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      description: string
      niveau: string
      categorie: string
    }, ExtArgs["result"]["competence"]>
    composites: {}
  }

  type CompetenceGetPayload<S extends boolean | null | undefined | CompetenceDefaultArgs> = $Result.GetResult<Prisma.$CompetencePayload, S>

  type CompetenceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CompetenceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CompetenceCountAggregateInputType | true
    }

  export interface CompetenceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Competence'], meta: { name: 'Competence' } }
    /**
     * Find zero or one Competence that matches the filter.
     * @param {CompetenceFindUniqueArgs} args - Arguments to find a Competence
     * @example
     * // Get one Competence
     * const competence = await prisma.competence.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CompetenceFindUniqueArgs>(args: SelectSubset<T, CompetenceFindUniqueArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Competence that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CompetenceFindUniqueOrThrowArgs} args - Arguments to find a Competence
     * @example
     * // Get one Competence
     * const competence = await prisma.competence.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CompetenceFindUniqueOrThrowArgs>(args: SelectSubset<T, CompetenceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Competence that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompetenceFindFirstArgs} args - Arguments to find a Competence
     * @example
     * // Get one Competence
     * const competence = await prisma.competence.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CompetenceFindFirstArgs>(args?: SelectSubset<T, CompetenceFindFirstArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Competence that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompetenceFindFirstOrThrowArgs} args - Arguments to find a Competence
     * @example
     * // Get one Competence
     * const competence = await prisma.competence.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CompetenceFindFirstOrThrowArgs>(args?: SelectSubset<T, CompetenceFindFirstOrThrowArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Competences that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompetenceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Competences
     * const competences = await prisma.competence.findMany()
     * 
     * // Get first 10 Competences
     * const competences = await prisma.competence.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const competenceWithIdOnly = await prisma.competence.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CompetenceFindManyArgs>(args?: SelectSubset<T, CompetenceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Competence.
     * @param {CompetenceCreateArgs} args - Arguments to create a Competence.
     * @example
     * // Create one Competence
     * const Competence = await prisma.competence.create({
     *   data: {
     *     // ... data to create a Competence
     *   }
     * })
     * 
     */
    create<T extends CompetenceCreateArgs>(args: SelectSubset<T, CompetenceCreateArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Competences.
     * @param {CompetenceCreateManyArgs} args - Arguments to create many Competences.
     * @example
     * // Create many Competences
     * const competence = await prisma.competence.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CompetenceCreateManyArgs>(args?: SelectSubset<T, CompetenceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Competences and returns the data saved in the database.
     * @param {CompetenceCreateManyAndReturnArgs} args - Arguments to create many Competences.
     * @example
     * // Create many Competences
     * const competence = await prisma.competence.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Competences and only return the `id`
     * const competenceWithIdOnly = await prisma.competence.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CompetenceCreateManyAndReturnArgs>(args?: SelectSubset<T, CompetenceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Competence.
     * @param {CompetenceDeleteArgs} args - Arguments to delete one Competence.
     * @example
     * // Delete one Competence
     * const Competence = await prisma.competence.delete({
     *   where: {
     *     // ... filter to delete one Competence
     *   }
     * })
     * 
     */
    delete<T extends CompetenceDeleteArgs>(args: SelectSubset<T, CompetenceDeleteArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Competence.
     * @param {CompetenceUpdateArgs} args - Arguments to update one Competence.
     * @example
     * // Update one Competence
     * const competence = await prisma.competence.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CompetenceUpdateArgs>(args: SelectSubset<T, CompetenceUpdateArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Competences.
     * @param {CompetenceDeleteManyArgs} args - Arguments to filter Competences to delete.
     * @example
     * // Delete a few Competences
     * const { count } = await prisma.competence.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CompetenceDeleteManyArgs>(args?: SelectSubset<T, CompetenceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Competences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompetenceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Competences
     * const competence = await prisma.competence.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CompetenceUpdateManyArgs>(args: SelectSubset<T, CompetenceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Competences and returns the data updated in the database.
     * @param {CompetenceUpdateManyAndReturnArgs} args - Arguments to update many Competences.
     * @example
     * // Update many Competences
     * const competence = await prisma.competence.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Competences and only return the `id`
     * const competenceWithIdOnly = await prisma.competence.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CompetenceUpdateManyAndReturnArgs>(args: SelectSubset<T, CompetenceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Competence.
     * @param {CompetenceUpsertArgs} args - Arguments to update or create a Competence.
     * @example
     * // Update or create a Competence
     * const competence = await prisma.competence.upsert({
     *   create: {
     *     // ... data to create a Competence
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Competence we want to update
     *   }
     * })
     */
    upsert<T extends CompetenceUpsertArgs>(args: SelectSubset<T, CompetenceUpsertArgs<ExtArgs>>): Prisma__CompetenceClient<$Result.GetResult<Prisma.$CompetencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Competences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompetenceCountArgs} args - Arguments to filter Competences to count.
     * @example
     * // Count the number of Competences
     * const count = await prisma.competence.count({
     *   where: {
     *     // ... the filter for the Competences we want to count
     *   }
     * })
    **/
    count<T extends CompetenceCountArgs>(
      args?: Subset<T, CompetenceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CompetenceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Competence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompetenceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CompetenceAggregateArgs>(args: Subset<T, CompetenceAggregateArgs>): Prisma.PrismaPromise<GetCompetenceAggregateType<T>>

    /**
     * Group by Competence.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CompetenceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CompetenceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CompetenceGroupByArgs['orderBy'] }
        : { orderBy?: CompetenceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CompetenceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCompetenceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Competence model
   */
  readonly fields: CompetenceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Competence.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CompetenceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    techniciens<T extends Competence$techniciensArgs<ExtArgs> = {}>(args?: Subset<T, Competence$techniciensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Competence model
   */
  interface CompetenceFieldRefs {
    readonly id: FieldRef<"Competence", 'String'>
    readonly description: FieldRef<"Competence", 'String'>
    readonly niveau: FieldRef<"Competence", 'String'>
    readonly categorie: FieldRef<"Competence", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Competence findUnique
   */
  export type CompetenceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * Filter, which Competence to fetch.
     */
    where: CompetenceWhereUniqueInput
  }

  /**
   * Competence findUniqueOrThrow
   */
  export type CompetenceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * Filter, which Competence to fetch.
     */
    where: CompetenceWhereUniqueInput
  }

  /**
   * Competence findFirst
   */
  export type CompetenceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * Filter, which Competence to fetch.
     */
    where?: CompetenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Competences to fetch.
     */
    orderBy?: CompetenceOrderByWithRelationInput | CompetenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Competences.
     */
    cursor?: CompetenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Competences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Competences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Competences.
     */
    distinct?: CompetenceScalarFieldEnum | CompetenceScalarFieldEnum[]
  }

  /**
   * Competence findFirstOrThrow
   */
  export type CompetenceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * Filter, which Competence to fetch.
     */
    where?: CompetenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Competences to fetch.
     */
    orderBy?: CompetenceOrderByWithRelationInput | CompetenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Competences.
     */
    cursor?: CompetenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Competences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Competences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Competences.
     */
    distinct?: CompetenceScalarFieldEnum | CompetenceScalarFieldEnum[]
  }

  /**
   * Competence findMany
   */
  export type CompetenceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * Filter, which Competences to fetch.
     */
    where?: CompetenceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Competences to fetch.
     */
    orderBy?: CompetenceOrderByWithRelationInput | CompetenceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Competences.
     */
    cursor?: CompetenceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Competences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Competences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Competences.
     */
    distinct?: CompetenceScalarFieldEnum | CompetenceScalarFieldEnum[]
  }

  /**
   * Competence create
   */
  export type CompetenceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * The data needed to create a Competence.
     */
    data: XOR<CompetenceCreateInput, CompetenceUncheckedCreateInput>
  }

  /**
   * Competence createMany
   */
  export type CompetenceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Competences.
     */
    data: CompetenceCreateManyInput | CompetenceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Competence createManyAndReturn
   */
  export type CompetenceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * The data used to create many Competences.
     */
    data: CompetenceCreateManyInput | CompetenceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Competence update
   */
  export type CompetenceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * The data needed to update a Competence.
     */
    data: XOR<CompetenceUpdateInput, CompetenceUncheckedUpdateInput>
    /**
     * Choose, which Competence to update.
     */
    where: CompetenceWhereUniqueInput
  }

  /**
   * Competence updateMany
   */
  export type CompetenceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Competences.
     */
    data: XOR<CompetenceUpdateManyMutationInput, CompetenceUncheckedUpdateManyInput>
    /**
     * Filter which Competences to update
     */
    where?: CompetenceWhereInput
    /**
     * Limit how many Competences to update.
     */
    limit?: number
  }

  /**
   * Competence updateManyAndReturn
   */
  export type CompetenceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * The data used to update Competences.
     */
    data: XOR<CompetenceUpdateManyMutationInput, CompetenceUncheckedUpdateManyInput>
    /**
     * Filter which Competences to update
     */
    where?: CompetenceWhereInput
    /**
     * Limit how many Competences to update.
     */
    limit?: number
  }

  /**
   * Competence upsert
   */
  export type CompetenceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * The filter to search for the Competence to update in case it exists.
     */
    where: CompetenceWhereUniqueInput
    /**
     * In case the Competence found by the `where` argument doesn't exist, create a new Competence with this data.
     */
    create: XOR<CompetenceCreateInput, CompetenceUncheckedCreateInput>
    /**
     * In case the Competence was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CompetenceUpdateInput, CompetenceUncheckedUpdateInput>
  }

  /**
   * Competence delete
   */
  export type CompetenceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
    /**
     * Filter which Competence to delete.
     */
    where: CompetenceWhereUniqueInput
  }

  /**
   * Competence deleteMany
   */
  export type CompetenceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Competences to delete
     */
    where?: CompetenceWhereInput
    /**
     * Limit how many Competences to delete.
     */
    limit?: number
  }

  /**
   * Competence.techniciens
   */
  export type Competence$techniciensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    where?: TechnicienWhereInput
    orderBy?: TechnicienOrderByWithRelationInput | TechnicienOrderByWithRelationInput[]
    cursor?: TechnicienWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TechnicienScalarFieldEnum | TechnicienScalarFieldEnum[]
  }

  /**
   * Competence without action
   */
  export type CompetenceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Competence
     */
    select?: CompetenceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Competence
     */
    omit?: CompetenceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CompetenceInclude<ExtArgs> | null
  }


  /**
   * Model Experience
   */

  export type AggregateExperience = {
    _count: ExperienceCountAggregateOutputType | null
    _avg: ExperienceAvgAggregateOutputType | null
    _sum: ExperienceSumAggregateOutputType | null
    _min: ExperienceMinAggregateOutputType | null
    _max: ExperienceMaxAggregateOutputType | null
  }

  export type ExperienceAvgAggregateOutputType = {
    nombreAnnees: number | null
  }

  export type ExperienceSumAggregateOutputType = {
    nombreAnnees: number | null
  }

  export type ExperienceMinAggregateOutputType = {
    id: string | null
    nombreAnnees: number | null
    description: string | null
    periodeDebut: Date | null
    periodeFin: Date | null
    technicienId: string | null
  }

  export type ExperienceMaxAggregateOutputType = {
    id: string | null
    nombreAnnees: number | null
    description: string | null
    periodeDebut: Date | null
    periodeFin: Date | null
    technicienId: string | null
  }

  export type ExperienceCountAggregateOutputType = {
    id: number
    nombreAnnees: number
    description: number
    periodeDebut: number
    periodeFin: number
    technicienId: number
    _all: number
  }


  export type ExperienceAvgAggregateInputType = {
    nombreAnnees?: true
  }

  export type ExperienceSumAggregateInputType = {
    nombreAnnees?: true
  }

  export type ExperienceMinAggregateInputType = {
    id?: true
    nombreAnnees?: true
    description?: true
    periodeDebut?: true
    periodeFin?: true
    technicienId?: true
  }

  export type ExperienceMaxAggregateInputType = {
    id?: true
    nombreAnnees?: true
    description?: true
    periodeDebut?: true
    periodeFin?: true
    technicienId?: true
  }

  export type ExperienceCountAggregateInputType = {
    id?: true
    nombreAnnees?: true
    description?: true
    periodeDebut?: true
    periodeFin?: true
    technicienId?: true
    _all?: true
  }

  export type ExperienceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Experience to aggregate.
     */
    where?: ExperienceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Experiences to fetch.
     */
    orderBy?: ExperienceOrderByWithRelationInput | ExperienceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ExperienceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Experiences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Experiences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Experiences
    **/
    _count?: true | ExperienceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ExperienceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ExperienceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ExperienceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ExperienceMaxAggregateInputType
  }

  export type GetExperienceAggregateType<T extends ExperienceAggregateArgs> = {
        [P in keyof T & keyof AggregateExperience]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateExperience[P]>
      : GetScalarType<T[P], AggregateExperience[P]>
  }




  export type ExperienceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ExperienceWhereInput
    orderBy?: ExperienceOrderByWithAggregationInput | ExperienceOrderByWithAggregationInput[]
    by: ExperienceScalarFieldEnum[] | ExperienceScalarFieldEnum
    having?: ExperienceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ExperienceCountAggregateInputType | true
    _avg?: ExperienceAvgAggregateInputType
    _sum?: ExperienceSumAggregateInputType
    _min?: ExperienceMinAggregateInputType
    _max?: ExperienceMaxAggregateInputType
  }

  export type ExperienceGroupByOutputType = {
    id: string
    nombreAnnees: number
    description: string
    periodeDebut: Date
    periodeFin: Date | null
    technicienId: string
    _count: ExperienceCountAggregateOutputType | null
    _avg: ExperienceAvgAggregateOutputType | null
    _sum: ExperienceSumAggregateOutputType | null
    _min: ExperienceMinAggregateOutputType | null
    _max: ExperienceMaxAggregateOutputType | null
  }

  type GetExperienceGroupByPayload<T extends ExperienceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ExperienceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ExperienceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ExperienceGroupByOutputType[P]>
            : GetScalarType<T[P], ExperienceGroupByOutputType[P]>
        }
      >
    >


  export type ExperienceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombreAnnees?: boolean
    description?: boolean
    periodeDebut?: boolean
    periodeFin?: boolean
    technicienId?: boolean
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["experience"]>

  export type ExperienceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombreAnnees?: boolean
    description?: boolean
    periodeDebut?: boolean
    periodeFin?: boolean
    technicienId?: boolean
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["experience"]>

  export type ExperienceSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    nombreAnnees?: boolean
    description?: boolean
    periodeDebut?: boolean
    periodeFin?: boolean
    technicienId?: boolean
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["experience"]>

  export type ExperienceSelectScalar = {
    id?: boolean
    nombreAnnees?: boolean
    description?: boolean
    periodeDebut?: boolean
    periodeFin?: boolean
    technicienId?: boolean
  }

  export type ExperienceOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "nombreAnnees" | "description" | "periodeDebut" | "periodeFin" | "technicienId", ExtArgs["result"]["experience"]>
  export type ExperienceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }
  export type ExperienceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }
  export type ExperienceIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }

  export type $ExperiencePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Experience"
    objects: {
      technicien: Prisma.$TechnicienPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      nombreAnnees: number
      description: string
      periodeDebut: Date
      periodeFin: Date | null
      technicienId: string
    }, ExtArgs["result"]["experience"]>
    composites: {}
  }

  type ExperienceGetPayload<S extends boolean | null | undefined | ExperienceDefaultArgs> = $Result.GetResult<Prisma.$ExperiencePayload, S>

  type ExperienceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ExperienceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ExperienceCountAggregateInputType | true
    }

  export interface ExperienceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Experience'], meta: { name: 'Experience' } }
    /**
     * Find zero or one Experience that matches the filter.
     * @param {ExperienceFindUniqueArgs} args - Arguments to find a Experience
     * @example
     * // Get one Experience
     * const experience = await prisma.experience.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ExperienceFindUniqueArgs>(args: SelectSubset<T, ExperienceFindUniqueArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Experience that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ExperienceFindUniqueOrThrowArgs} args - Arguments to find a Experience
     * @example
     * // Get one Experience
     * const experience = await prisma.experience.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ExperienceFindUniqueOrThrowArgs>(args: SelectSubset<T, ExperienceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Experience that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceFindFirstArgs} args - Arguments to find a Experience
     * @example
     * // Get one Experience
     * const experience = await prisma.experience.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ExperienceFindFirstArgs>(args?: SelectSubset<T, ExperienceFindFirstArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Experience that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceFindFirstOrThrowArgs} args - Arguments to find a Experience
     * @example
     * // Get one Experience
     * const experience = await prisma.experience.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ExperienceFindFirstOrThrowArgs>(args?: SelectSubset<T, ExperienceFindFirstOrThrowArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Experiences that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Experiences
     * const experiences = await prisma.experience.findMany()
     * 
     * // Get first 10 Experiences
     * const experiences = await prisma.experience.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const experienceWithIdOnly = await prisma.experience.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ExperienceFindManyArgs>(args?: SelectSubset<T, ExperienceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Experience.
     * @param {ExperienceCreateArgs} args - Arguments to create a Experience.
     * @example
     * // Create one Experience
     * const Experience = await prisma.experience.create({
     *   data: {
     *     // ... data to create a Experience
     *   }
     * })
     * 
     */
    create<T extends ExperienceCreateArgs>(args: SelectSubset<T, ExperienceCreateArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Experiences.
     * @param {ExperienceCreateManyArgs} args - Arguments to create many Experiences.
     * @example
     * // Create many Experiences
     * const experience = await prisma.experience.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ExperienceCreateManyArgs>(args?: SelectSubset<T, ExperienceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Experiences and returns the data saved in the database.
     * @param {ExperienceCreateManyAndReturnArgs} args - Arguments to create many Experiences.
     * @example
     * // Create many Experiences
     * const experience = await prisma.experience.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Experiences and only return the `id`
     * const experienceWithIdOnly = await prisma.experience.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ExperienceCreateManyAndReturnArgs>(args?: SelectSubset<T, ExperienceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Experience.
     * @param {ExperienceDeleteArgs} args - Arguments to delete one Experience.
     * @example
     * // Delete one Experience
     * const Experience = await prisma.experience.delete({
     *   where: {
     *     // ... filter to delete one Experience
     *   }
     * })
     * 
     */
    delete<T extends ExperienceDeleteArgs>(args: SelectSubset<T, ExperienceDeleteArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Experience.
     * @param {ExperienceUpdateArgs} args - Arguments to update one Experience.
     * @example
     * // Update one Experience
     * const experience = await prisma.experience.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ExperienceUpdateArgs>(args: SelectSubset<T, ExperienceUpdateArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Experiences.
     * @param {ExperienceDeleteManyArgs} args - Arguments to filter Experiences to delete.
     * @example
     * // Delete a few Experiences
     * const { count } = await prisma.experience.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ExperienceDeleteManyArgs>(args?: SelectSubset<T, ExperienceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Experiences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Experiences
     * const experience = await prisma.experience.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ExperienceUpdateManyArgs>(args: SelectSubset<T, ExperienceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Experiences and returns the data updated in the database.
     * @param {ExperienceUpdateManyAndReturnArgs} args - Arguments to update many Experiences.
     * @example
     * // Update many Experiences
     * const experience = await prisma.experience.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Experiences and only return the `id`
     * const experienceWithIdOnly = await prisma.experience.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends ExperienceUpdateManyAndReturnArgs>(args: SelectSubset<T, ExperienceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Experience.
     * @param {ExperienceUpsertArgs} args - Arguments to update or create a Experience.
     * @example
     * // Update or create a Experience
     * const experience = await prisma.experience.upsert({
     *   create: {
     *     // ... data to create a Experience
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Experience we want to update
     *   }
     * })
     */
    upsert<T extends ExperienceUpsertArgs>(args: SelectSubset<T, ExperienceUpsertArgs<ExtArgs>>): Prisma__ExperienceClient<$Result.GetResult<Prisma.$ExperiencePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Experiences.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceCountArgs} args - Arguments to filter Experiences to count.
     * @example
     * // Count the number of Experiences
     * const count = await prisma.experience.count({
     *   where: {
     *     // ... the filter for the Experiences we want to count
     *   }
     * })
    **/
    count<T extends ExperienceCountArgs>(
      args?: Subset<T, ExperienceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ExperienceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Experience.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ExperienceAggregateArgs>(args: Subset<T, ExperienceAggregateArgs>): Prisma.PrismaPromise<GetExperienceAggregateType<T>>

    /**
     * Group by Experience.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ExperienceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ExperienceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ExperienceGroupByArgs['orderBy'] }
        : { orderBy?: ExperienceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ExperienceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetExperienceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Experience model
   */
  readonly fields: ExperienceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Experience.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ExperienceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    technicien<T extends TechnicienDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TechnicienDefaultArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Experience model
   */
  interface ExperienceFieldRefs {
    readonly id: FieldRef<"Experience", 'String'>
    readonly nombreAnnees: FieldRef<"Experience", 'Int'>
    readonly description: FieldRef<"Experience", 'String'>
    readonly periodeDebut: FieldRef<"Experience", 'DateTime'>
    readonly periodeFin: FieldRef<"Experience", 'DateTime'>
    readonly technicienId: FieldRef<"Experience", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Experience findUnique
   */
  export type ExperienceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * Filter, which Experience to fetch.
     */
    where: ExperienceWhereUniqueInput
  }

  /**
   * Experience findUniqueOrThrow
   */
  export type ExperienceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * Filter, which Experience to fetch.
     */
    where: ExperienceWhereUniqueInput
  }

  /**
   * Experience findFirst
   */
  export type ExperienceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * Filter, which Experience to fetch.
     */
    where?: ExperienceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Experiences to fetch.
     */
    orderBy?: ExperienceOrderByWithRelationInput | ExperienceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Experiences.
     */
    cursor?: ExperienceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Experiences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Experiences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Experiences.
     */
    distinct?: ExperienceScalarFieldEnum | ExperienceScalarFieldEnum[]
  }

  /**
   * Experience findFirstOrThrow
   */
  export type ExperienceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * Filter, which Experience to fetch.
     */
    where?: ExperienceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Experiences to fetch.
     */
    orderBy?: ExperienceOrderByWithRelationInput | ExperienceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Experiences.
     */
    cursor?: ExperienceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Experiences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Experiences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Experiences.
     */
    distinct?: ExperienceScalarFieldEnum | ExperienceScalarFieldEnum[]
  }

  /**
   * Experience findMany
   */
  export type ExperienceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * Filter, which Experiences to fetch.
     */
    where?: ExperienceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Experiences to fetch.
     */
    orderBy?: ExperienceOrderByWithRelationInput | ExperienceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Experiences.
     */
    cursor?: ExperienceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Experiences from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Experiences.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Experiences.
     */
    distinct?: ExperienceScalarFieldEnum | ExperienceScalarFieldEnum[]
  }

  /**
   * Experience create
   */
  export type ExperienceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * The data needed to create a Experience.
     */
    data: XOR<ExperienceCreateInput, ExperienceUncheckedCreateInput>
  }

  /**
   * Experience createMany
   */
  export type ExperienceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Experiences.
     */
    data: ExperienceCreateManyInput | ExperienceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Experience createManyAndReturn
   */
  export type ExperienceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * The data used to create many Experiences.
     */
    data: ExperienceCreateManyInput | ExperienceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Experience update
   */
  export type ExperienceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * The data needed to update a Experience.
     */
    data: XOR<ExperienceUpdateInput, ExperienceUncheckedUpdateInput>
    /**
     * Choose, which Experience to update.
     */
    where: ExperienceWhereUniqueInput
  }

  /**
   * Experience updateMany
   */
  export type ExperienceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Experiences.
     */
    data: XOR<ExperienceUpdateManyMutationInput, ExperienceUncheckedUpdateManyInput>
    /**
     * Filter which Experiences to update
     */
    where?: ExperienceWhereInput
    /**
     * Limit how many Experiences to update.
     */
    limit?: number
  }

  /**
   * Experience updateManyAndReturn
   */
  export type ExperienceUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * The data used to update Experiences.
     */
    data: XOR<ExperienceUpdateManyMutationInput, ExperienceUncheckedUpdateManyInput>
    /**
     * Filter which Experiences to update
     */
    where?: ExperienceWhereInput
    /**
     * Limit how many Experiences to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Experience upsert
   */
  export type ExperienceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * The filter to search for the Experience to update in case it exists.
     */
    where: ExperienceWhereUniqueInput
    /**
     * In case the Experience found by the `where` argument doesn't exist, create a new Experience with this data.
     */
    create: XOR<ExperienceCreateInput, ExperienceUncheckedCreateInput>
    /**
     * In case the Experience was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ExperienceUpdateInput, ExperienceUncheckedUpdateInput>
  }

  /**
   * Experience delete
   */
  export type ExperienceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
    /**
     * Filter which Experience to delete.
     */
    where: ExperienceWhereUniqueInput
  }

  /**
   * Experience deleteMany
   */
  export type ExperienceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Experiences to delete
     */
    where?: ExperienceWhereInput
    /**
     * Limit how many Experiences to delete.
     */
    limit?: number
  }

  /**
   * Experience without action
   */
  export type ExperienceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Experience
     */
    select?: ExperienceSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Experience
     */
    omit?: ExperienceOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ExperienceInclude<ExtArgs> | null
  }


  /**
   * Model CategorieIntervention
   */

  export type AggregateCategorieIntervention = {
    _count: CategorieInterventionCountAggregateOutputType | null
    _min: CategorieInterventionMinAggregateOutputType | null
    _max: CategorieInterventionMaxAggregateOutputType | null
  }

  export type CategorieInterventionMinAggregateOutputType = {
    id: string | null
    description: string | null
  }

  export type CategorieInterventionMaxAggregateOutputType = {
    id: string | null
    description: string | null
  }

  export type CategorieInterventionCountAggregateOutputType = {
    id: number
    description: number
    _all: number
  }


  export type CategorieInterventionMinAggregateInputType = {
    id?: true
    description?: true
  }

  export type CategorieInterventionMaxAggregateInputType = {
    id?: true
    description?: true
  }

  export type CategorieInterventionCountAggregateInputType = {
    id?: true
    description?: true
    _all?: true
  }

  export type CategorieInterventionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CategorieIntervention to aggregate.
     */
    where?: CategorieInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategorieInterventions to fetch.
     */
    orderBy?: CategorieInterventionOrderByWithRelationInput | CategorieInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CategorieInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategorieInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategorieInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CategorieInterventions
    **/
    _count?: true | CategorieInterventionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CategorieInterventionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CategorieInterventionMaxAggregateInputType
  }

  export type GetCategorieInterventionAggregateType<T extends CategorieInterventionAggregateArgs> = {
        [P in keyof T & keyof AggregateCategorieIntervention]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCategorieIntervention[P]>
      : GetScalarType<T[P], AggregateCategorieIntervention[P]>
  }




  export type CategorieInterventionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategorieInterventionWhereInput
    orderBy?: CategorieInterventionOrderByWithAggregationInput | CategorieInterventionOrderByWithAggregationInput[]
    by: CategorieInterventionScalarFieldEnum[] | CategorieInterventionScalarFieldEnum
    having?: CategorieInterventionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CategorieInterventionCountAggregateInputType | true
    _min?: CategorieInterventionMinAggregateInputType
    _max?: CategorieInterventionMaxAggregateInputType
  }

  export type CategorieInterventionGroupByOutputType = {
    id: string
    description: string
    _count: CategorieInterventionCountAggregateOutputType | null
    _min: CategorieInterventionMinAggregateOutputType | null
    _max: CategorieInterventionMaxAggregateOutputType | null
  }

  type GetCategorieInterventionGroupByPayload<T extends CategorieInterventionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CategorieInterventionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CategorieInterventionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CategorieInterventionGroupByOutputType[P]>
            : GetScalarType<T[P], CategorieInterventionGroupByOutputType[P]>
        }
      >
    >


  export type CategorieInterventionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    demandes?: boolean | CategorieIntervention$demandesArgs<ExtArgs>
    _count?: boolean | CategorieInterventionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["categorieIntervention"]>

  export type CategorieInterventionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
  }, ExtArgs["result"]["categorieIntervention"]>

  export type CategorieInterventionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
  }, ExtArgs["result"]["categorieIntervention"]>

  export type CategorieInterventionSelectScalar = {
    id?: boolean
    description?: boolean
  }

  export type CategorieInterventionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "description", ExtArgs["result"]["categorieIntervention"]>
  export type CategorieInterventionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    demandes?: boolean | CategorieIntervention$demandesArgs<ExtArgs>
    _count?: boolean | CategorieInterventionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CategorieInterventionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type CategorieInterventionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CategorieInterventionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CategorieIntervention"
    objects: {
      demandes: Prisma.$DemandeInterventionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      description: string
    }, ExtArgs["result"]["categorieIntervention"]>
    composites: {}
  }

  type CategorieInterventionGetPayload<S extends boolean | null | undefined | CategorieInterventionDefaultArgs> = $Result.GetResult<Prisma.$CategorieInterventionPayload, S>

  type CategorieInterventionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CategorieInterventionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CategorieInterventionCountAggregateInputType | true
    }

  export interface CategorieInterventionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CategorieIntervention'], meta: { name: 'CategorieIntervention' } }
    /**
     * Find zero or one CategorieIntervention that matches the filter.
     * @param {CategorieInterventionFindUniqueArgs} args - Arguments to find a CategorieIntervention
     * @example
     * // Get one CategorieIntervention
     * const categorieIntervention = await prisma.categorieIntervention.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CategorieInterventionFindUniqueArgs>(args: SelectSubset<T, CategorieInterventionFindUniqueArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one CategorieIntervention that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CategorieInterventionFindUniqueOrThrowArgs} args - Arguments to find a CategorieIntervention
     * @example
     * // Get one CategorieIntervention
     * const categorieIntervention = await prisma.categorieIntervention.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CategorieInterventionFindUniqueOrThrowArgs>(args: SelectSubset<T, CategorieInterventionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CategorieIntervention that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategorieInterventionFindFirstArgs} args - Arguments to find a CategorieIntervention
     * @example
     * // Get one CategorieIntervention
     * const categorieIntervention = await prisma.categorieIntervention.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CategorieInterventionFindFirstArgs>(args?: SelectSubset<T, CategorieInterventionFindFirstArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first CategorieIntervention that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategorieInterventionFindFirstOrThrowArgs} args - Arguments to find a CategorieIntervention
     * @example
     * // Get one CategorieIntervention
     * const categorieIntervention = await prisma.categorieIntervention.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CategorieInterventionFindFirstOrThrowArgs>(args?: SelectSubset<T, CategorieInterventionFindFirstOrThrowArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more CategorieInterventions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategorieInterventionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CategorieInterventions
     * const categorieInterventions = await prisma.categorieIntervention.findMany()
     * 
     * // Get first 10 CategorieInterventions
     * const categorieInterventions = await prisma.categorieIntervention.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const categorieInterventionWithIdOnly = await prisma.categorieIntervention.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CategorieInterventionFindManyArgs>(args?: SelectSubset<T, CategorieInterventionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a CategorieIntervention.
     * @param {CategorieInterventionCreateArgs} args - Arguments to create a CategorieIntervention.
     * @example
     * // Create one CategorieIntervention
     * const CategorieIntervention = await prisma.categorieIntervention.create({
     *   data: {
     *     // ... data to create a CategorieIntervention
     *   }
     * })
     * 
     */
    create<T extends CategorieInterventionCreateArgs>(args: SelectSubset<T, CategorieInterventionCreateArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many CategorieInterventions.
     * @param {CategorieInterventionCreateManyArgs} args - Arguments to create many CategorieInterventions.
     * @example
     * // Create many CategorieInterventions
     * const categorieIntervention = await prisma.categorieIntervention.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CategorieInterventionCreateManyArgs>(args?: SelectSubset<T, CategorieInterventionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CategorieInterventions and returns the data saved in the database.
     * @param {CategorieInterventionCreateManyAndReturnArgs} args - Arguments to create many CategorieInterventions.
     * @example
     * // Create many CategorieInterventions
     * const categorieIntervention = await prisma.categorieIntervention.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CategorieInterventions and only return the `id`
     * const categorieInterventionWithIdOnly = await prisma.categorieIntervention.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CategorieInterventionCreateManyAndReturnArgs>(args?: SelectSubset<T, CategorieInterventionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a CategorieIntervention.
     * @param {CategorieInterventionDeleteArgs} args - Arguments to delete one CategorieIntervention.
     * @example
     * // Delete one CategorieIntervention
     * const CategorieIntervention = await prisma.categorieIntervention.delete({
     *   where: {
     *     // ... filter to delete one CategorieIntervention
     *   }
     * })
     * 
     */
    delete<T extends CategorieInterventionDeleteArgs>(args: SelectSubset<T, CategorieInterventionDeleteArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one CategorieIntervention.
     * @param {CategorieInterventionUpdateArgs} args - Arguments to update one CategorieIntervention.
     * @example
     * // Update one CategorieIntervention
     * const categorieIntervention = await prisma.categorieIntervention.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CategorieInterventionUpdateArgs>(args: SelectSubset<T, CategorieInterventionUpdateArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more CategorieInterventions.
     * @param {CategorieInterventionDeleteManyArgs} args - Arguments to filter CategorieInterventions to delete.
     * @example
     * // Delete a few CategorieInterventions
     * const { count } = await prisma.categorieIntervention.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CategorieInterventionDeleteManyArgs>(args?: SelectSubset<T, CategorieInterventionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CategorieInterventions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategorieInterventionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CategorieInterventions
     * const categorieIntervention = await prisma.categorieIntervention.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CategorieInterventionUpdateManyArgs>(args: SelectSubset<T, CategorieInterventionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CategorieInterventions and returns the data updated in the database.
     * @param {CategorieInterventionUpdateManyAndReturnArgs} args - Arguments to update many CategorieInterventions.
     * @example
     * // Update many CategorieInterventions
     * const categorieIntervention = await prisma.categorieIntervention.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more CategorieInterventions and only return the `id`
     * const categorieInterventionWithIdOnly = await prisma.categorieIntervention.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CategorieInterventionUpdateManyAndReturnArgs>(args: SelectSubset<T, CategorieInterventionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one CategorieIntervention.
     * @param {CategorieInterventionUpsertArgs} args - Arguments to update or create a CategorieIntervention.
     * @example
     * // Update or create a CategorieIntervention
     * const categorieIntervention = await prisma.categorieIntervention.upsert({
     *   create: {
     *     // ... data to create a CategorieIntervention
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CategorieIntervention we want to update
     *   }
     * })
     */
    upsert<T extends CategorieInterventionUpsertArgs>(args: SelectSubset<T, CategorieInterventionUpsertArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of CategorieInterventions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategorieInterventionCountArgs} args - Arguments to filter CategorieInterventions to count.
     * @example
     * // Count the number of CategorieInterventions
     * const count = await prisma.categorieIntervention.count({
     *   where: {
     *     // ... the filter for the CategorieInterventions we want to count
     *   }
     * })
    **/
    count<T extends CategorieInterventionCountArgs>(
      args?: Subset<T, CategorieInterventionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CategorieInterventionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CategorieIntervention.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategorieInterventionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CategorieInterventionAggregateArgs>(args: Subset<T, CategorieInterventionAggregateArgs>): Prisma.PrismaPromise<GetCategorieInterventionAggregateType<T>>

    /**
     * Group by CategorieIntervention.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategorieInterventionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CategorieInterventionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CategorieInterventionGroupByArgs['orderBy'] }
        : { orderBy?: CategorieInterventionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CategorieInterventionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategorieInterventionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CategorieIntervention model
   */
  readonly fields: CategorieInterventionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CategorieIntervention.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CategorieInterventionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    demandes<T extends CategorieIntervention$demandesArgs<ExtArgs> = {}>(args?: Subset<T, CategorieIntervention$demandesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CategorieIntervention model
   */
  interface CategorieInterventionFieldRefs {
    readonly id: FieldRef<"CategorieIntervention", 'String'>
    readonly description: FieldRef<"CategorieIntervention", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CategorieIntervention findUnique
   */
  export type CategorieInterventionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * Filter, which CategorieIntervention to fetch.
     */
    where: CategorieInterventionWhereUniqueInput
  }

  /**
   * CategorieIntervention findUniqueOrThrow
   */
  export type CategorieInterventionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * Filter, which CategorieIntervention to fetch.
     */
    where: CategorieInterventionWhereUniqueInput
  }

  /**
   * CategorieIntervention findFirst
   */
  export type CategorieInterventionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * Filter, which CategorieIntervention to fetch.
     */
    where?: CategorieInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategorieInterventions to fetch.
     */
    orderBy?: CategorieInterventionOrderByWithRelationInput | CategorieInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CategorieInterventions.
     */
    cursor?: CategorieInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategorieInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategorieInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CategorieInterventions.
     */
    distinct?: CategorieInterventionScalarFieldEnum | CategorieInterventionScalarFieldEnum[]
  }

  /**
   * CategorieIntervention findFirstOrThrow
   */
  export type CategorieInterventionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * Filter, which CategorieIntervention to fetch.
     */
    where?: CategorieInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategorieInterventions to fetch.
     */
    orderBy?: CategorieInterventionOrderByWithRelationInput | CategorieInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CategorieInterventions.
     */
    cursor?: CategorieInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategorieInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategorieInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CategorieInterventions.
     */
    distinct?: CategorieInterventionScalarFieldEnum | CategorieInterventionScalarFieldEnum[]
  }

  /**
   * CategorieIntervention findMany
   */
  export type CategorieInterventionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * Filter, which CategorieInterventions to fetch.
     */
    where?: CategorieInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CategorieInterventions to fetch.
     */
    orderBy?: CategorieInterventionOrderByWithRelationInput | CategorieInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CategorieInterventions.
     */
    cursor?: CategorieInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CategorieInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CategorieInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CategorieInterventions.
     */
    distinct?: CategorieInterventionScalarFieldEnum | CategorieInterventionScalarFieldEnum[]
  }

  /**
   * CategorieIntervention create
   */
  export type CategorieInterventionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * The data needed to create a CategorieIntervention.
     */
    data: XOR<CategorieInterventionCreateInput, CategorieInterventionUncheckedCreateInput>
  }

  /**
   * CategorieIntervention createMany
   */
  export type CategorieInterventionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CategorieInterventions.
     */
    data: CategorieInterventionCreateManyInput | CategorieInterventionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CategorieIntervention createManyAndReturn
   */
  export type CategorieInterventionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * The data used to create many CategorieInterventions.
     */
    data: CategorieInterventionCreateManyInput | CategorieInterventionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CategorieIntervention update
   */
  export type CategorieInterventionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * The data needed to update a CategorieIntervention.
     */
    data: XOR<CategorieInterventionUpdateInput, CategorieInterventionUncheckedUpdateInput>
    /**
     * Choose, which CategorieIntervention to update.
     */
    where: CategorieInterventionWhereUniqueInput
  }

  /**
   * CategorieIntervention updateMany
   */
  export type CategorieInterventionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CategorieInterventions.
     */
    data: XOR<CategorieInterventionUpdateManyMutationInput, CategorieInterventionUncheckedUpdateManyInput>
    /**
     * Filter which CategorieInterventions to update
     */
    where?: CategorieInterventionWhereInput
    /**
     * Limit how many CategorieInterventions to update.
     */
    limit?: number
  }

  /**
   * CategorieIntervention updateManyAndReturn
   */
  export type CategorieInterventionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * The data used to update CategorieInterventions.
     */
    data: XOR<CategorieInterventionUpdateManyMutationInput, CategorieInterventionUncheckedUpdateManyInput>
    /**
     * Filter which CategorieInterventions to update
     */
    where?: CategorieInterventionWhereInput
    /**
     * Limit how many CategorieInterventions to update.
     */
    limit?: number
  }

  /**
   * CategorieIntervention upsert
   */
  export type CategorieInterventionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * The filter to search for the CategorieIntervention to update in case it exists.
     */
    where: CategorieInterventionWhereUniqueInput
    /**
     * In case the CategorieIntervention found by the `where` argument doesn't exist, create a new CategorieIntervention with this data.
     */
    create: XOR<CategorieInterventionCreateInput, CategorieInterventionUncheckedCreateInput>
    /**
     * In case the CategorieIntervention was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CategorieInterventionUpdateInput, CategorieInterventionUncheckedUpdateInput>
  }

  /**
   * CategorieIntervention delete
   */
  export type CategorieInterventionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
    /**
     * Filter which CategorieIntervention to delete.
     */
    where: CategorieInterventionWhereUniqueInput
  }

  /**
   * CategorieIntervention deleteMany
   */
  export type CategorieInterventionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CategorieInterventions to delete
     */
    where?: CategorieInterventionWhereInput
    /**
     * Limit how many CategorieInterventions to delete.
     */
    limit?: number
  }

  /**
   * CategorieIntervention.demandes
   */
  export type CategorieIntervention$demandesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    where?: DemandeInterventionWhereInput
    orderBy?: DemandeInterventionOrderByWithRelationInput | DemandeInterventionOrderByWithRelationInput[]
    cursor?: DemandeInterventionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: DemandeInterventionScalarFieldEnum | DemandeInterventionScalarFieldEnum[]
  }

  /**
   * CategorieIntervention without action
   */
  export type CategorieInterventionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CategorieIntervention
     */
    select?: CategorieInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the CategorieIntervention
     */
    omit?: CategorieInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CategorieInterventionInclude<ExtArgs> | null
  }


  /**
   * Model DemandeIntervention
   */

  export type AggregateDemandeIntervention = {
    _count: DemandeInterventionCountAggregateOutputType | null
    _min: DemandeInterventionMinAggregateOutputType | null
    _max: DemandeInterventionMaxAggregateOutputType | null
  }

  export type DemandeInterventionMinAggregateOutputType = {
    id: string | null
    description: string | null
    date: Date | null
    statut: $Enums.StatutDemande | null
    particulierId: string | null
    technicienId: string | null
    categorieId: string | null
    createdAt: Date | null
  }

  export type DemandeInterventionMaxAggregateOutputType = {
    id: string | null
    description: string | null
    date: Date | null
    statut: $Enums.StatutDemande | null
    particulierId: string | null
    technicienId: string | null
    categorieId: string | null
    createdAt: Date | null
  }

  export type DemandeInterventionCountAggregateOutputType = {
    id: number
    description: number
    date: number
    statut: number
    particulierId: number
    technicienId: number
    categorieId: number
    createdAt: number
    _all: number
  }


  export type DemandeInterventionMinAggregateInputType = {
    id?: true
    description?: true
    date?: true
    statut?: true
    particulierId?: true
    technicienId?: true
    categorieId?: true
    createdAt?: true
  }

  export type DemandeInterventionMaxAggregateInputType = {
    id?: true
    description?: true
    date?: true
    statut?: true
    particulierId?: true
    technicienId?: true
    categorieId?: true
    createdAt?: true
  }

  export type DemandeInterventionCountAggregateInputType = {
    id?: true
    description?: true
    date?: true
    statut?: true
    particulierId?: true
    technicienId?: true
    categorieId?: true
    createdAt?: true
    _all?: true
  }

  export type DemandeInterventionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DemandeIntervention to aggregate.
     */
    where?: DemandeInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandeInterventions to fetch.
     */
    orderBy?: DemandeInterventionOrderByWithRelationInput | DemandeInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: DemandeInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandeInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandeInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned DemandeInterventions
    **/
    _count?: true | DemandeInterventionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: DemandeInterventionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: DemandeInterventionMaxAggregateInputType
  }

  export type GetDemandeInterventionAggregateType<T extends DemandeInterventionAggregateArgs> = {
        [P in keyof T & keyof AggregateDemandeIntervention]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateDemandeIntervention[P]>
      : GetScalarType<T[P], AggregateDemandeIntervention[P]>
  }




  export type DemandeInterventionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: DemandeInterventionWhereInput
    orderBy?: DemandeInterventionOrderByWithAggregationInput | DemandeInterventionOrderByWithAggregationInput[]
    by: DemandeInterventionScalarFieldEnum[] | DemandeInterventionScalarFieldEnum
    having?: DemandeInterventionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: DemandeInterventionCountAggregateInputType | true
    _min?: DemandeInterventionMinAggregateInputType
    _max?: DemandeInterventionMaxAggregateInputType
  }

  export type DemandeInterventionGroupByOutputType = {
    id: string
    description: string
    date: Date
    statut: $Enums.StatutDemande
    particulierId: string
    technicienId: string | null
    categorieId: string
    createdAt: Date
    _count: DemandeInterventionCountAggregateOutputType | null
    _min: DemandeInterventionMinAggregateOutputType | null
    _max: DemandeInterventionMaxAggregateOutputType | null
  }

  type GetDemandeInterventionGroupByPayload<T extends DemandeInterventionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<DemandeInterventionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof DemandeInterventionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], DemandeInterventionGroupByOutputType[P]>
            : GetScalarType<T[P], DemandeInterventionGroupByOutputType[P]>
        }
      >
    >


  export type DemandeInterventionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    date?: boolean
    statut?: boolean
    particulierId?: boolean
    technicienId?: boolean
    categorieId?: boolean
    createdAt?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    technicien?: boolean | DemandeIntervention$technicienArgs<ExtArgs>
    categorie?: boolean | CategorieInterventionDefaultArgs<ExtArgs>
    candidatures?: boolean | DemandeIntervention$candidaturesArgs<ExtArgs>
    signalements?: boolean | DemandeIntervention$signalementsArgs<ExtArgs>
    _count?: boolean | DemandeInterventionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["demandeIntervention"]>

  export type DemandeInterventionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    date?: boolean
    statut?: boolean
    particulierId?: boolean
    technicienId?: boolean
    categorieId?: boolean
    createdAt?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    technicien?: boolean | DemandeIntervention$technicienArgs<ExtArgs>
    categorie?: boolean | CategorieInterventionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["demandeIntervention"]>

  export type DemandeInterventionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    date?: boolean
    statut?: boolean
    particulierId?: boolean
    technicienId?: boolean
    categorieId?: boolean
    createdAt?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    technicien?: boolean | DemandeIntervention$technicienArgs<ExtArgs>
    categorie?: boolean | CategorieInterventionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["demandeIntervention"]>

  export type DemandeInterventionSelectScalar = {
    id?: boolean
    description?: boolean
    date?: boolean
    statut?: boolean
    particulierId?: boolean
    technicienId?: boolean
    categorieId?: boolean
    createdAt?: boolean
  }

  export type DemandeInterventionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "description" | "date" | "statut" | "particulierId" | "technicienId" | "categorieId" | "createdAt", ExtArgs["result"]["demandeIntervention"]>
  export type DemandeInterventionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    technicien?: boolean | DemandeIntervention$technicienArgs<ExtArgs>
    categorie?: boolean | CategorieInterventionDefaultArgs<ExtArgs>
    candidatures?: boolean | DemandeIntervention$candidaturesArgs<ExtArgs>
    signalements?: boolean | DemandeIntervention$signalementsArgs<ExtArgs>
    _count?: boolean | DemandeInterventionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type DemandeInterventionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    technicien?: boolean | DemandeIntervention$technicienArgs<ExtArgs>
    categorie?: boolean | CategorieInterventionDefaultArgs<ExtArgs>
  }
  export type DemandeInterventionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    technicien?: boolean | DemandeIntervention$technicienArgs<ExtArgs>
    categorie?: boolean | CategorieInterventionDefaultArgs<ExtArgs>
  }

  export type $DemandeInterventionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "DemandeIntervention"
    objects: {
      particulier: Prisma.$ParticulierPayload<ExtArgs>
      technicien: Prisma.$TechnicienPayload<ExtArgs> | null
      categorie: Prisma.$CategorieInterventionPayload<ExtArgs>
      candidatures: Prisma.$CandidaturePayload<ExtArgs>[]
      signalements: Prisma.$SignalementPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      description: string
      date: Date
      statut: $Enums.StatutDemande
      particulierId: string
      technicienId: string | null
      categorieId: string
      createdAt: Date
    }, ExtArgs["result"]["demandeIntervention"]>
    composites: {}
  }

  type DemandeInterventionGetPayload<S extends boolean | null | undefined | DemandeInterventionDefaultArgs> = $Result.GetResult<Prisma.$DemandeInterventionPayload, S>

  type DemandeInterventionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<DemandeInterventionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: DemandeInterventionCountAggregateInputType | true
    }

  export interface DemandeInterventionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['DemandeIntervention'], meta: { name: 'DemandeIntervention' } }
    /**
     * Find zero or one DemandeIntervention that matches the filter.
     * @param {DemandeInterventionFindUniqueArgs} args - Arguments to find a DemandeIntervention
     * @example
     * // Get one DemandeIntervention
     * const demandeIntervention = await prisma.demandeIntervention.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends DemandeInterventionFindUniqueArgs>(args: SelectSubset<T, DemandeInterventionFindUniqueArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one DemandeIntervention that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {DemandeInterventionFindUniqueOrThrowArgs} args - Arguments to find a DemandeIntervention
     * @example
     * // Get one DemandeIntervention
     * const demandeIntervention = await prisma.demandeIntervention.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends DemandeInterventionFindUniqueOrThrowArgs>(args: SelectSubset<T, DemandeInterventionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DemandeIntervention that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandeInterventionFindFirstArgs} args - Arguments to find a DemandeIntervention
     * @example
     * // Get one DemandeIntervention
     * const demandeIntervention = await prisma.demandeIntervention.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends DemandeInterventionFindFirstArgs>(args?: SelectSubset<T, DemandeInterventionFindFirstArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first DemandeIntervention that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandeInterventionFindFirstOrThrowArgs} args - Arguments to find a DemandeIntervention
     * @example
     * // Get one DemandeIntervention
     * const demandeIntervention = await prisma.demandeIntervention.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends DemandeInterventionFindFirstOrThrowArgs>(args?: SelectSubset<T, DemandeInterventionFindFirstOrThrowArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more DemandeInterventions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandeInterventionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all DemandeInterventions
     * const demandeInterventions = await prisma.demandeIntervention.findMany()
     * 
     * // Get first 10 DemandeInterventions
     * const demandeInterventions = await prisma.demandeIntervention.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const demandeInterventionWithIdOnly = await prisma.demandeIntervention.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends DemandeInterventionFindManyArgs>(args?: SelectSubset<T, DemandeInterventionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a DemandeIntervention.
     * @param {DemandeInterventionCreateArgs} args - Arguments to create a DemandeIntervention.
     * @example
     * // Create one DemandeIntervention
     * const DemandeIntervention = await prisma.demandeIntervention.create({
     *   data: {
     *     // ... data to create a DemandeIntervention
     *   }
     * })
     * 
     */
    create<T extends DemandeInterventionCreateArgs>(args: SelectSubset<T, DemandeInterventionCreateArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many DemandeInterventions.
     * @param {DemandeInterventionCreateManyArgs} args - Arguments to create many DemandeInterventions.
     * @example
     * // Create many DemandeInterventions
     * const demandeIntervention = await prisma.demandeIntervention.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends DemandeInterventionCreateManyArgs>(args?: SelectSubset<T, DemandeInterventionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many DemandeInterventions and returns the data saved in the database.
     * @param {DemandeInterventionCreateManyAndReturnArgs} args - Arguments to create many DemandeInterventions.
     * @example
     * // Create many DemandeInterventions
     * const demandeIntervention = await prisma.demandeIntervention.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many DemandeInterventions and only return the `id`
     * const demandeInterventionWithIdOnly = await prisma.demandeIntervention.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends DemandeInterventionCreateManyAndReturnArgs>(args?: SelectSubset<T, DemandeInterventionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a DemandeIntervention.
     * @param {DemandeInterventionDeleteArgs} args - Arguments to delete one DemandeIntervention.
     * @example
     * // Delete one DemandeIntervention
     * const DemandeIntervention = await prisma.demandeIntervention.delete({
     *   where: {
     *     // ... filter to delete one DemandeIntervention
     *   }
     * })
     * 
     */
    delete<T extends DemandeInterventionDeleteArgs>(args: SelectSubset<T, DemandeInterventionDeleteArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one DemandeIntervention.
     * @param {DemandeInterventionUpdateArgs} args - Arguments to update one DemandeIntervention.
     * @example
     * // Update one DemandeIntervention
     * const demandeIntervention = await prisma.demandeIntervention.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends DemandeInterventionUpdateArgs>(args: SelectSubset<T, DemandeInterventionUpdateArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more DemandeInterventions.
     * @param {DemandeInterventionDeleteManyArgs} args - Arguments to filter DemandeInterventions to delete.
     * @example
     * // Delete a few DemandeInterventions
     * const { count } = await prisma.demandeIntervention.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends DemandeInterventionDeleteManyArgs>(args?: SelectSubset<T, DemandeInterventionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DemandeInterventions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandeInterventionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many DemandeInterventions
     * const demandeIntervention = await prisma.demandeIntervention.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends DemandeInterventionUpdateManyArgs>(args: SelectSubset<T, DemandeInterventionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more DemandeInterventions and returns the data updated in the database.
     * @param {DemandeInterventionUpdateManyAndReturnArgs} args - Arguments to update many DemandeInterventions.
     * @example
     * // Update many DemandeInterventions
     * const demandeIntervention = await prisma.demandeIntervention.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more DemandeInterventions and only return the `id`
     * const demandeInterventionWithIdOnly = await prisma.demandeIntervention.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends DemandeInterventionUpdateManyAndReturnArgs>(args: SelectSubset<T, DemandeInterventionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one DemandeIntervention.
     * @param {DemandeInterventionUpsertArgs} args - Arguments to update or create a DemandeIntervention.
     * @example
     * // Update or create a DemandeIntervention
     * const demandeIntervention = await prisma.demandeIntervention.upsert({
     *   create: {
     *     // ... data to create a DemandeIntervention
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the DemandeIntervention we want to update
     *   }
     * })
     */
    upsert<T extends DemandeInterventionUpsertArgs>(args: SelectSubset<T, DemandeInterventionUpsertArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of DemandeInterventions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandeInterventionCountArgs} args - Arguments to filter DemandeInterventions to count.
     * @example
     * // Count the number of DemandeInterventions
     * const count = await prisma.demandeIntervention.count({
     *   where: {
     *     // ... the filter for the DemandeInterventions we want to count
     *   }
     * })
    **/
    count<T extends DemandeInterventionCountArgs>(
      args?: Subset<T, DemandeInterventionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], DemandeInterventionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a DemandeIntervention.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandeInterventionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends DemandeInterventionAggregateArgs>(args: Subset<T, DemandeInterventionAggregateArgs>): Prisma.PrismaPromise<GetDemandeInterventionAggregateType<T>>

    /**
     * Group by DemandeIntervention.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {DemandeInterventionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends DemandeInterventionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: DemandeInterventionGroupByArgs['orderBy'] }
        : { orderBy?: DemandeInterventionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, DemandeInterventionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDemandeInterventionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the DemandeIntervention model
   */
  readonly fields: DemandeInterventionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for DemandeIntervention.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__DemandeInterventionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    particulier<T extends ParticulierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ParticulierDefaultArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    technicien<T extends DemandeIntervention$technicienArgs<ExtArgs> = {}>(args?: Subset<T, DemandeIntervention$technicienArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    categorie<T extends CategorieInterventionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CategorieInterventionDefaultArgs<ExtArgs>>): Prisma__CategorieInterventionClient<$Result.GetResult<Prisma.$CategorieInterventionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    candidatures<T extends DemandeIntervention$candidaturesArgs<ExtArgs> = {}>(args?: Subset<T, DemandeIntervention$candidaturesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    signalements<T extends DemandeIntervention$signalementsArgs<ExtArgs> = {}>(args?: Subset<T, DemandeIntervention$signalementsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the DemandeIntervention model
   */
  interface DemandeInterventionFieldRefs {
    readonly id: FieldRef<"DemandeIntervention", 'String'>
    readonly description: FieldRef<"DemandeIntervention", 'String'>
    readonly date: FieldRef<"DemandeIntervention", 'DateTime'>
    readonly statut: FieldRef<"DemandeIntervention", 'StatutDemande'>
    readonly particulierId: FieldRef<"DemandeIntervention", 'String'>
    readonly technicienId: FieldRef<"DemandeIntervention", 'String'>
    readonly categorieId: FieldRef<"DemandeIntervention", 'String'>
    readonly createdAt: FieldRef<"DemandeIntervention", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * DemandeIntervention findUnique
   */
  export type DemandeInterventionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * Filter, which DemandeIntervention to fetch.
     */
    where: DemandeInterventionWhereUniqueInput
  }

  /**
   * DemandeIntervention findUniqueOrThrow
   */
  export type DemandeInterventionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * Filter, which DemandeIntervention to fetch.
     */
    where: DemandeInterventionWhereUniqueInput
  }

  /**
   * DemandeIntervention findFirst
   */
  export type DemandeInterventionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * Filter, which DemandeIntervention to fetch.
     */
    where?: DemandeInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandeInterventions to fetch.
     */
    orderBy?: DemandeInterventionOrderByWithRelationInput | DemandeInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DemandeInterventions.
     */
    cursor?: DemandeInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandeInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandeInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemandeInterventions.
     */
    distinct?: DemandeInterventionScalarFieldEnum | DemandeInterventionScalarFieldEnum[]
  }

  /**
   * DemandeIntervention findFirstOrThrow
   */
  export type DemandeInterventionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * Filter, which DemandeIntervention to fetch.
     */
    where?: DemandeInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandeInterventions to fetch.
     */
    orderBy?: DemandeInterventionOrderByWithRelationInput | DemandeInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for DemandeInterventions.
     */
    cursor?: DemandeInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandeInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandeInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemandeInterventions.
     */
    distinct?: DemandeInterventionScalarFieldEnum | DemandeInterventionScalarFieldEnum[]
  }

  /**
   * DemandeIntervention findMany
   */
  export type DemandeInterventionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * Filter, which DemandeInterventions to fetch.
     */
    where?: DemandeInterventionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of DemandeInterventions to fetch.
     */
    orderBy?: DemandeInterventionOrderByWithRelationInput | DemandeInterventionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing DemandeInterventions.
     */
    cursor?: DemandeInterventionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` DemandeInterventions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` DemandeInterventions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of DemandeInterventions.
     */
    distinct?: DemandeInterventionScalarFieldEnum | DemandeInterventionScalarFieldEnum[]
  }

  /**
   * DemandeIntervention create
   */
  export type DemandeInterventionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * The data needed to create a DemandeIntervention.
     */
    data: XOR<DemandeInterventionCreateInput, DemandeInterventionUncheckedCreateInput>
  }

  /**
   * DemandeIntervention createMany
   */
  export type DemandeInterventionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many DemandeInterventions.
     */
    data: DemandeInterventionCreateManyInput | DemandeInterventionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * DemandeIntervention createManyAndReturn
   */
  export type DemandeInterventionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * The data used to create many DemandeInterventions.
     */
    data: DemandeInterventionCreateManyInput | DemandeInterventionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * DemandeIntervention update
   */
  export type DemandeInterventionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * The data needed to update a DemandeIntervention.
     */
    data: XOR<DemandeInterventionUpdateInput, DemandeInterventionUncheckedUpdateInput>
    /**
     * Choose, which DemandeIntervention to update.
     */
    where: DemandeInterventionWhereUniqueInput
  }

  /**
   * DemandeIntervention updateMany
   */
  export type DemandeInterventionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update DemandeInterventions.
     */
    data: XOR<DemandeInterventionUpdateManyMutationInput, DemandeInterventionUncheckedUpdateManyInput>
    /**
     * Filter which DemandeInterventions to update
     */
    where?: DemandeInterventionWhereInput
    /**
     * Limit how many DemandeInterventions to update.
     */
    limit?: number
  }

  /**
   * DemandeIntervention updateManyAndReturn
   */
  export type DemandeInterventionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * The data used to update DemandeInterventions.
     */
    data: XOR<DemandeInterventionUpdateManyMutationInput, DemandeInterventionUncheckedUpdateManyInput>
    /**
     * Filter which DemandeInterventions to update
     */
    where?: DemandeInterventionWhereInput
    /**
     * Limit how many DemandeInterventions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * DemandeIntervention upsert
   */
  export type DemandeInterventionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * The filter to search for the DemandeIntervention to update in case it exists.
     */
    where: DemandeInterventionWhereUniqueInput
    /**
     * In case the DemandeIntervention found by the `where` argument doesn't exist, create a new DemandeIntervention with this data.
     */
    create: XOR<DemandeInterventionCreateInput, DemandeInterventionUncheckedCreateInput>
    /**
     * In case the DemandeIntervention was found with the provided `where` argument, update it with this data.
     */
    update: XOR<DemandeInterventionUpdateInput, DemandeInterventionUncheckedUpdateInput>
  }

  /**
   * DemandeIntervention delete
   */
  export type DemandeInterventionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
    /**
     * Filter which DemandeIntervention to delete.
     */
    where: DemandeInterventionWhereUniqueInput
  }

  /**
   * DemandeIntervention deleteMany
   */
  export type DemandeInterventionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which DemandeInterventions to delete
     */
    where?: DemandeInterventionWhereInput
    /**
     * Limit how many DemandeInterventions to delete.
     */
    limit?: number
  }

  /**
   * DemandeIntervention.technicien
   */
  export type DemandeIntervention$technicienArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Technicien
     */
    select?: TechnicienSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Technicien
     */
    omit?: TechnicienOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TechnicienInclude<ExtArgs> | null
    where?: TechnicienWhereInput
  }

  /**
   * DemandeIntervention.candidatures
   */
  export type DemandeIntervention$candidaturesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    where?: CandidatureWhereInput
    orderBy?: CandidatureOrderByWithRelationInput | CandidatureOrderByWithRelationInput[]
    cursor?: CandidatureWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CandidatureScalarFieldEnum | CandidatureScalarFieldEnum[]
  }

  /**
   * DemandeIntervention.signalements
   */
  export type DemandeIntervention$signalementsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    where?: SignalementWhereInput
    orderBy?: SignalementOrderByWithRelationInput | SignalementOrderByWithRelationInput[]
    cursor?: SignalementWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SignalementScalarFieldEnum | SignalementScalarFieldEnum[]
  }

  /**
   * DemandeIntervention without action
   */
  export type DemandeInterventionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the DemandeIntervention
     */
    select?: DemandeInterventionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the DemandeIntervention
     */
    omit?: DemandeInterventionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: DemandeInterventionInclude<ExtArgs> | null
  }


  /**
   * Model Candidature
   */

  export type AggregateCandidature = {
    _count: CandidatureCountAggregateOutputType | null
    _min: CandidatureMinAggregateOutputType | null
    _max: CandidatureMaxAggregateOutputType | null
  }

  export type CandidatureMinAggregateOutputType = {
    id: string | null
    dateC: Date | null
    statut: $Enums.StatutCandidature | null
    demandeId: string | null
    technicienId: string | null
  }

  export type CandidatureMaxAggregateOutputType = {
    id: string | null
    dateC: Date | null
    statut: $Enums.StatutCandidature | null
    demandeId: string | null
    technicienId: string | null
  }

  export type CandidatureCountAggregateOutputType = {
    id: number
    dateC: number
    statut: number
    demandeId: number
    technicienId: number
    _all: number
  }


  export type CandidatureMinAggregateInputType = {
    id?: true
    dateC?: true
    statut?: true
    demandeId?: true
    technicienId?: true
  }

  export type CandidatureMaxAggregateInputType = {
    id?: true
    dateC?: true
    statut?: true
    demandeId?: true
    technicienId?: true
  }

  export type CandidatureCountAggregateInputType = {
    id?: true
    dateC?: true
    statut?: true
    demandeId?: true
    technicienId?: true
    _all?: true
  }

  export type CandidatureAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidature to aggregate.
     */
    where?: CandidatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidatures to fetch.
     */
    orderBy?: CandidatureOrderByWithRelationInput | CandidatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidatures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Candidatures
    **/
    _count?: true | CandidatureCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidatureMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidatureMaxAggregateInputType
  }

  export type GetCandidatureAggregateType<T extends CandidatureAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidature]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidature[P]>
      : GetScalarType<T[P], AggregateCandidature[P]>
  }




  export type CandidatureGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidatureWhereInput
    orderBy?: CandidatureOrderByWithAggregationInput | CandidatureOrderByWithAggregationInput[]
    by: CandidatureScalarFieldEnum[] | CandidatureScalarFieldEnum
    having?: CandidatureScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidatureCountAggregateInputType | true
    _min?: CandidatureMinAggregateInputType
    _max?: CandidatureMaxAggregateInputType
  }

  export type CandidatureGroupByOutputType = {
    id: string
    dateC: Date
    statut: $Enums.StatutCandidature
    demandeId: string
    technicienId: string
    _count: CandidatureCountAggregateOutputType | null
    _min: CandidatureMinAggregateOutputType | null
    _max: CandidatureMaxAggregateOutputType | null
  }

  type GetCandidatureGroupByPayload<T extends CandidatureGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidatureGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidatureGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidatureGroupByOutputType[P]>
            : GetScalarType<T[P], CandidatureGroupByOutputType[P]>
        }
      >
    >


  export type CandidatureSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dateC?: boolean
    statut?: boolean
    demandeId?: boolean
    technicienId?: boolean
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidature"]>

  export type CandidatureSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dateC?: boolean
    statut?: boolean
    demandeId?: boolean
    technicienId?: boolean
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidature"]>

  export type CandidatureSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    dateC?: boolean
    statut?: boolean
    demandeId?: boolean
    technicienId?: boolean
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidature"]>

  export type CandidatureSelectScalar = {
    id?: boolean
    dateC?: boolean
    statut?: boolean
    demandeId?: boolean
    technicienId?: boolean
  }

  export type CandidatureOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "dateC" | "statut" | "demandeId" | "technicienId", ExtArgs["result"]["candidature"]>
  export type CandidatureInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }
  export type CandidatureIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }
  export type CandidatureIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
    technicien?: boolean | TechnicienDefaultArgs<ExtArgs>
  }

  export type $CandidaturePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Candidature"
    objects: {
      demande: Prisma.$DemandeInterventionPayload<ExtArgs>
      technicien: Prisma.$TechnicienPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      dateC: Date
      statut: $Enums.StatutCandidature
      demandeId: string
      technicienId: string
    }, ExtArgs["result"]["candidature"]>
    composites: {}
  }

  type CandidatureGetPayload<S extends boolean | null | undefined | CandidatureDefaultArgs> = $Result.GetResult<Prisma.$CandidaturePayload, S>

  type CandidatureCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CandidatureFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CandidatureCountAggregateInputType | true
    }

  export interface CandidatureDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Candidature'], meta: { name: 'Candidature' } }
    /**
     * Find zero or one Candidature that matches the filter.
     * @param {CandidatureFindUniqueArgs} args - Arguments to find a Candidature
     * @example
     * // Get one Candidature
     * const candidature = await prisma.candidature.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidatureFindUniqueArgs>(args: SelectSubset<T, CandidatureFindUniqueArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Candidature that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CandidatureFindUniqueOrThrowArgs} args - Arguments to find a Candidature
     * @example
     * // Get one Candidature
     * const candidature = await prisma.candidature.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidatureFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidatureFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidature that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatureFindFirstArgs} args - Arguments to find a Candidature
     * @example
     * // Get one Candidature
     * const candidature = await prisma.candidature.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidatureFindFirstArgs>(args?: SelectSubset<T, CandidatureFindFirstArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Candidature that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatureFindFirstOrThrowArgs} args - Arguments to find a Candidature
     * @example
     * // Get one Candidature
     * const candidature = await prisma.candidature.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidatureFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidatureFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Candidatures that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatureFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Candidatures
     * const candidatures = await prisma.candidature.findMany()
     * 
     * // Get first 10 Candidatures
     * const candidatures = await prisma.candidature.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidatureWithIdOnly = await prisma.candidature.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CandidatureFindManyArgs>(args?: SelectSubset<T, CandidatureFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Candidature.
     * @param {CandidatureCreateArgs} args - Arguments to create a Candidature.
     * @example
     * // Create one Candidature
     * const Candidature = await prisma.candidature.create({
     *   data: {
     *     // ... data to create a Candidature
     *   }
     * })
     * 
     */
    create<T extends CandidatureCreateArgs>(args: SelectSubset<T, CandidatureCreateArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Candidatures.
     * @param {CandidatureCreateManyArgs} args - Arguments to create many Candidatures.
     * @example
     * // Create many Candidatures
     * const candidature = await prisma.candidature.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidatureCreateManyArgs>(args?: SelectSubset<T, CandidatureCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Candidatures and returns the data saved in the database.
     * @param {CandidatureCreateManyAndReturnArgs} args - Arguments to create many Candidatures.
     * @example
     * // Create many Candidatures
     * const candidature = await prisma.candidature.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Candidatures and only return the `id`
     * const candidatureWithIdOnly = await prisma.candidature.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidatureCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidatureCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Candidature.
     * @param {CandidatureDeleteArgs} args - Arguments to delete one Candidature.
     * @example
     * // Delete one Candidature
     * const Candidature = await prisma.candidature.delete({
     *   where: {
     *     // ... filter to delete one Candidature
     *   }
     * })
     * 
     */
    delete<T extends CandidatureDeleteArgs>(args: SelectSubset<T, CandidatureDeleteArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Candidature.
     * @param {CandidatureUpdateArgs} args - Arguments to update one Candidature.
     * @example
     * // Update one Candidature
     * const candidature = await prisma.candidature.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidatureUpdateArgs>(args: SelectSubset<T, CandidatureUpdateArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Candidatures.
     * @param {CandidatureDeleteManyArgs} args - Arguments to filter Candidatures to delete.
     * @example
     * // Delete a few Candidatures
     * const { count } = await prisma.candidature.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidatureDeleteManyArgs>(args?: SelectSubset<T, CandidatureDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidatures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatureUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Candidatures
     * const candidature = await prisma.candidature.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidatureUpdateManyArgs>(args: SelectSubset<T, CandidatureUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidatures and returns the data updated in the database.
     * @param {CandidatureUpdateManyAndReturnArgs} args - Arguments to update many Candidatures.
     * @example
     * // Update many Candidatures
     * const candidature = await prisma.candidature.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Candidatures and only return the `id`
     * const candidatureWithIdOnly = await prisma.candidature.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends CandidatureUpdateManyAndReturnArgs>(args: SelectSubset<T, CandidatureUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Candidature.
     * @param {CandidatureUpsertArgs} args - Arguments to update or create a Candidature.
     * @example
     * // Update or create a Candidature
     * const candidature = await prisma.candidature.upsert({
     *   create: {
     *     // ... data to create a Candidature
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Candidature we want to update
     *   }
     * })
     */
    upsert<T extends CandidatureUpsertArgs>(args: SelectSubset<T, CandidatureUpsertArgs<ExtArgs>>): Prisma__CandidatureClient<$Result.GetResult<Prisma.$CandidaturePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Candidatures.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatureCountArgs} args - Arguments to filter Candidatures to count.
     * @example
     * // Count the number of Candidatures
     * const count = await prisma.candidature.count({
     *   where: {
     *     // ... the filter for the Candidatures we want to count
     *   }
     * })
    **/
    count<T extends CandidatureCountArgs>(
      args?: Subset<T, CandidatureCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidatureCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Candidature.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatureAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidatureAggregateArgs>(args: Subset<T, CandidatureAggregateArgs>): Prisma.PrismaPromise<GetCandidatureAggregateType<T>>

    /**
     * Group by Candidature.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidatureGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CandidatureGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidatureGroupByArgs['orderBy'] }
        : { orderBy?: CandidatureGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CandidatureGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidatureGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Candidature model
   */
  readonly fields: CandidatureFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Candidature.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidatureClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    demande<T extends DemandeInterventionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DemandeInterventionDefaultArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    technicien<T extends TechnicienDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TechnicienDefaultArgs<ExtArgs>>): Prisma__TechnicienClient<$Result.GetResult<Prisma.$TechnicienPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Candidature model
   */
  interface CandidatureFieldRefs {
    readonly id: FieldRef<"Candidature", 'String'>
    readonly dateC: FieldRef<"Candidature", 'DateTime'>
    readonly statut: FieldRef<"Candidature", 'StatutCandidature'>
    readonly demandeId: FieldRef<"Candidature", 'String'>
    readonly technicienId: FieldRef<"Candidature", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Candidature findUnique
   */
  export type CandidatureFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * Filter, which Candidature to fetch.
     */
    where: CandidatureWhereUniqueInput
  }

  /**
   * Candidature findUniqueOrThrow
   */
  export type CandidatureFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * Filter, which Candidature to fetch.
     */
    where: CandidatureWhereUniqueInput
  }

  /**
   * Candidature findFirst
   */
  export type CandidatureFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * Filter, which Candidature to fetch.
     */
    where?: CandidatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidatures to fetch.
     */
    orderBy?: CandidatureOrderByWithRelationInput | CandidatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidatures.
     */
    cursor?: CandidatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidatures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidatures.
     */
    distinct?: CandidatureScalarFieldEnum | CandidatureScalarFieldEnum[]
  }

  /**
   * Candidature findFirstOrThrow
   */
  export type CandidatureFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * Filter, which Candidature to fetch.
     */
    where?: CandidatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidatures to fetch.
     */
    orderBy?: CandidatureOrderByWithRelationInput | CandidatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidatures.
     */
    cursor?: CandidatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidatures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidatures.
     */
    distinct?: CandidatureScalarFieldEnum | CandidatureScalarFieldEnum[]
  }

  /**
   * Candidature findMany
   */
  export type CandidatureFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * Filter, which Candidatures to fetch.
     */
    where?: CandidatureWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidatures to fetch.
     */
    orderBy?: CandidatureOrderByWithRelationInput | CandidatureOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Candidatures.
     */
    cursor?: CandidatureWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidatures from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidatures.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidatures.
     */
    distinct?: CandidatureScalarFieldEnum | CandidatureScalarFieldEnum[]
  }

  /**
   * Candidature create
   */
  export type CandidatureCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * The data needed to create a Candidature.
     */
    data: XOR<CandidatureCreateInput, CandidatureUncheckedCreateInput>
  }

  /**
   * Candidature createMany
   */
  export type CandidatureCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Candidatures.
     */
    data: CandidatureCreateManyInput | CandidatureCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Candidature createManyAndReturn
   */
  export type CandidatureCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * The data used to create many Candidatures.
     */
    data: CandidatureCreateManyInput | CandidatureCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Candidature update
   */
  export type CandidatureUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * The data needed to update a Candidature.
     */
    data: XOR<CandidatureUpdateInput, CandidatureUncheckedUpdateInput>
    /**
     * Choose, which Candidature to update.
     */
    where: CandidatureWhereUniqueInput
  }

  /**
   * Candidature updateMany
   */
  export type CandidatureUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Candidatures.
     */
    data: XOR<CandidatureUpdateManyMutationInput, CandidatureUncheckedUpdateManyInput>
    /**
     * Filter which Candidatures to update
     */
    where?: CandidatureWhereInput
    /**
     * Limit how many Candidatures to update.
     */
    limit?: number
  }

  /**
   * Candidature updateManyAndReturn
   */
  export type CandidatureUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * The data used to update Candidatures.
     */
    data: XOR<CandidatureUpdateManyMutationInput, CandidatureUncheckedUpdateManyInput>
    /**
     * Filter which Candidatures to update
     */
    where?: CandidatureWhereInput
    /**
     * Limit how many Candidatures to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Candidature upsert
   */
  export type CandidatureUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * The filter to search for the Candidature to update in case it exists.
     */
    where: CandidatureWhereUniqueInput
    /**
     * In case the Candidature found by the `where` argument doesn't exist, create a new Candidature with this data.
     */
    create: XOR<CandidatureCreateInput, CandidatureUncheckedCreateInput>
    /**
     * In case the Candidature was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidatureUpdateInput, CandidatureUncheckedUpdateInput>
  }

  /**
   * Candidature delete
   */
  export type CandidatureDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
    /**
     * Filter which Candidature to delete.
     */
    where: CandidatureWhereUniqueInput
  }

  /**
   * Candidature deleteMany
   */
  export type CandidatureDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidatures to delete
     */
    where?: CandidatureWhereInput
    /**
     * Limit how many Candidatures to delete.
     */
    limit?: number
  }

  /**
   * Candidature without action
   */
  export type CandidatureDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidature
     */
    select?: CandidatureSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Candidature
     */
    omit?: CandidatureOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidatureInclude<ExtArgs> | null
  }


  /**
   * Model Avis
   */

  export type AggregateAvis = {
    _count: AvisCountAggregateOutputType | null
    _avg: AvisAvgAggregateOutputType | null
    _sum: AvisSumAggregateOutputType | null
    _min: AvisMinAggregateOutputType | null
    _max: AvisMaxAggregateOutputType | null
  }

  export type AvisAvgAggregateOutputType = {
    note: number | null
  }

  export type AvisSumAggregateOutputType = {
    note: number | null
  }

  export type AvisMinAggregateOutputType = {
    id: string | null
    note: number | null
    commentaire: string | null
    date: Date | null
    particulierId: string | null
  }

  export type AvisMaxAggregateOutputType = {
    id: string | null
    note: number | null
    commentaire: string | null
    date: Date | null
    particulierId: string | null
  }

  export type AvisCountAggregateOutputType = {
    id: number
    note: number
    commentaire: number
    date: number
    particulierId: number
    _all: number
  }


  export type AvisAvgAggregateInputType = {
    note?: true
  }

  export type AvisSumAggregateInputType = {
    note?: true
  }

  export type AvisMinAggregateInputType = {
    id?: true
    note?: true
    commentaire?: true
    date?: true
    particulierId?: true
  }

  export type AvisMaxAggregateInputType = {
    id?: true
    note?: true
    commentaire?: true
    date?: true
    particulierId?: true
  }

  export type AvisCountAggregateInputType = {
    id?: true
    note?: true
    commentaire?: true
    date?: true
    particulierId?: true
    _all?: true
  }

  export type AvisAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Avis to aggregate.
     */
    where?: AvisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Avis to fetch.
     */
    orderBy?: AvisOrderByWithRelationInput | AvisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AvisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Avis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Avis
    **/
    _count?: true | AvisCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AvisAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AvisSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AvisMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AvisMaxAggregateInputType
  }

  export type GetAvisAggregateType<T extends AvisAggregateArgs> = {
        [P in keyof T & keyof AggregateAvis]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAvis[P]>
      : GetScalarType<T[P], AggregateAvis[P]>
  }




  export type AvisGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AvisWhereInput
    orderBy?: AvisOrderByWithAggregationInput | AvisOrderByWithAggregationInput[]
    by: AvisScalarFieldEnum[] | AvisScalarFieldEnum
    having?: AvisScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AvisCountAggregateInputType | true
    _avg?: AvisAvgAggregateInputType
    _sum?: AvisSumAggregateInputType
    _min?: AvisMinAggregateInputType
    _max?: AvisMaxAggregateInputType
  }

  export type AvisGroupByOutputType = {
    id: string
    note: number
    commentaire: string
    date: Date
    particulierId: string
    _count: AvisCountAggregateOutputType | null
    _avg: AvisAvgAggregateOutputType | null
    _sum: AvisSumAggregateOutputType | null
    _min: AvisMinAggregateOutputType | null
    _max: AvisMaxAggregateOutputType | null
  }

  type GetAvisGroupByPayload<T extends AvisGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AvisGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AvisGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AvisGroupByOutputType[P]>
            : GetScalarType<T[P], AvisGroupByOutputType[P]>
        }
      >
    >


  export type AvisSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    note?: boolean
    commentaire?: boolean
    date?: boolean
    particulierId?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["avis"]>

  export type AvisSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    note?: boolean
    commentaire?: boolean
    date?: boolean
    particulierId?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["avis"]>

  export type AvisSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    note?: boolean
    commentaire?: boolean
    date?: boolean
    particulierId?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["avis"]>

  export type AvisSelectScalar = {
    id?: boolean
    note?: boolean
    commentaire?: boolean
    date?: boolean
    particulierId?: boolean
  }

  export type AvisOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "note" | "commentaire" | "date" | "particulierId", ExtArgs["result"]["avis"]>
  export type AvisInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
  }
  export type AvisIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
  }
  export type AvisIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
  }

  export type $AvisPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Avis"
    objects: {
      particulier: Prisma.$ParticulierPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      note: number
      commentaire: string
      date: Date
      particulierId: string
    }, ExtArgs["result"]["avis"]>
    composites: {}
  }

  type AvisGetPayload<S extends boolean | null | undefined | AvisDefaultArgs> = $Result.GetResult<Prisma.$AvisPayload, S>

  type AvisCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AvisFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AvisCountAggregateInputType | true
    }

  export interface AvisDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Avis'], meta: { name: 'Avis' } }
    /**
     * Find zero or one Avis that matches the filter.
     * @param {AvisFindUniqueArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AvisFindUniqueArgs>(args: SelectSubset<T, AvisFindUniqueArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Avis that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AvisFindUniqueOrThrowArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AvisFindUniqueOrThrowArgs>(args: SelectSubset<T, AvisFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Avis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisFindFirstArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AvisFindFirstArgs>(args?: SelectSubset<T, AvisFindFirstArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Avis that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisFindFirstOrThrowArgs} args - Arguments to find a Avis
     * @example
     * // Get one Avis
     * const avis = await prisma.avis.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AvisFindFirstOrThrowArgs>(args?: SelectSubset<T, AvisFindFirstOrThrowArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Avis that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Avis
     * const avis = await prisma.avis.findMany()
     * 
     * // Get first 10 Avis
     * const avis = await prisma.avis.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const avisWithIdOnly = await prisma.avis.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AvisFindManyArgs>(args?: SelectSubset<T, AvisFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Avis.
     * @param {AvisCreateArgs} args - Arguments to create a Avis.
     * @example
     * // Create one Avis
     * const Avis = await prisma.avis.create({
     *   data: {
     *     // ... data to create a Avis
     *   }
     * })
     * 
     */
    create<T extends AvisCreateArgs>(args: SelectSubset<T, AvisCreateArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Avis.
     * @param {AvisCreateManyArgs} args - Arguments to create many Avis.
     * @example
     * // Create many Avis
     * const avis = await prisma.avis.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AvisCreateManyArgs>(args?: SelectSubset<T, AvisCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Avis and returns the data saved in the database.
     * @param {AvisCreateManyAndReturnArgs} args - Arguments to create many Avis.
     * @example
     * // Create many Avis
     * const avis = await prisma.avis.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Avis and only return the `id`
     * const avisWithIdOnly = await prisma.avis.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AvisCreateManyAndReturnArgs>(args?: SelectSubset<T, AvisCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Avis.
     * @param {AvisDeleteArgs} args - Arguments to delete one Avis.
     * @example
     * // Delete one Avis
     * const Avis = await prisma.avis.delete({
     *   where: {
     *     // ... filter to delete one Avis
     *   }
     * })
     * 
     */
    delete<T extends AvisDeleteArgs>(args: SelectSubset<T, AvisDeleteArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Avis.
     * @param {AvisUpdateArgs} args - Arguments to update one Avis.
     * @example
     * // Update one Avis
     * const avis = await prisma.avis.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AvisUpdateArgs>(args: SelectSubset<T, AvisUpdateArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Avis.
     * @param {AvisDeleteManyArgs} args - Arguments to filter Avis to delete.
     * @example
     * // Delete a few Avis
     * const { count } = await prisma.avis.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AvisDeleteManyArgs>(args?: SelectSubset<T, AvisDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Avis
     * const avis = await prisma.avis.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AvisUpdateManyArgs>(args: SelectSubset<T, AvisUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Avis and returns the data updated in the database.
     * @param {AvisUpdateManyAndReturnArgs} args - Arguments to update many Avis.
     * @example
     * // Update many Avis
     * const avis = await prisma.avis.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Avis and only return the `id`
     * const avisWithIdOnly = await prisma.avis.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AvisUpdateManyAndReturnArgs>(args: SelectSubset<T, AvisUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Avis.
     * @param {AvisUpsertArgs} args - Arguments to update or create a Avis.
     * @example
     * // Update or create a Avis
     * const avis = await prisma.avis.upsert({
     *   create: {
     *     // ... data to create a Avis
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Avis we want to update
     *   }
     * })
     */
    upsert<T extends AvisUpsertArgs>(args: SelectSubset<T, AvisUpsertArgs<ExtArgs>>): Prisma__AvisClient<$Result.GetResult<Prisma.$AvisPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisCountArgs} args - Arguments to filter Avis to count.
     * @example
     * // Count the number of Avis
     * const count = await prisma.avis.count({
     *   where: {
     *     // ... the filter for the Avis we want to count
     *   }
     * })
    **/
    count<T extends AvisCountArgs>(
      args?: Subset<T, AvisCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AvisCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AvisAggregateArgs>(args: Subset<T, AvisAggregateArgs>): Prisma.PrismaPromise<GetAvisAggregateType<T>>

    /**
     * Group by Avis.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AvisGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AvisGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AvisGroupByArgs['orderBy'] }
        : { orderBy?: AvisGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AvisGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAvisGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Avis model
   */
  readonly fields: AvisFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Avis.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AvisClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    particulier<T extends ParticulierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ParticulierDefaultArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Avis model
   */
  interface AvisFieldRefs {
    readonly id: FieldRef<"Avis", 'String'>
    readonly note: FieldRef<"Avis", 'Int'>
    readonly commentaire: FieldRef<"Avis", 'String'>
    readonly date: FieldRef<"Avis", 'DateTime'>
    readonly particulierId: FieldRef<"Avis", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Avis findUnique
   */
  export type AvisFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * Filter, which Avis to fetch.
     */
    where: AvisWhereUniqueInput
  }

  /**
   * Avis findUniqueOrThrow
   */
  export type AvisFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * Filter, which Avis to fetch.
     */
    where: AvisWhereUniqueInput
  }

  /**
   * Avis findFirst
   */
  export type AvisFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * Filter, which Avis to fetch.
     */
    where?: AvisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Avis to fetch.
     */
    orderBy?: AvisOrderByWithRelationInput | AvisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Avis.
     */
    cursor?: AvisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Avis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Avis.
     */
    distinct?: AvisScalarFieldEnum | AvisScalarFieldEnum[]
  }

  /**
   * Avis findFirstOrThrow
   */
  export type AvisFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * Filter, which Avis to fetch.
     */
    where?: AvisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Avis to fetch.
     */
    orderBy?: AvisOrderByWithRelationInput | AvisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Avis.
     */
    cursor?: AvisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Avis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Avis.
     */
    distinct?: AvisScalarFieldEnum | AvisScalarFieldEnum[]
  }

  /**
   * Avis findMany
   */
  export type AvisFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * Filter, which Avis to fetch.
     */
    where?: AvisWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Avis to fetch.
     */
    orderBy?: AvisOrderByWithRelationInput | AvisOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Avis.
     */
    cursor?: AvisWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Avis from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Avis.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Avis.
     */
    distinct?: AvisScalarFieldEnum | AvisScalarFieldEnum[]
  }

  /**
   * Avis create
   */
  export type AvisCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * The data needed to create a Avis.
     */
    data: XOR<AvisCreateInput, AvisUncheckedCreateInput>
  }

  /**
   * Avis createMany
   */
  export type AvisCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Avis.
     */
    data: AvisCreateManyInput | AvisCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Avis createManyAndReturn
   */
  export type AvisCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * The data used to create many Avis.
     */
    data: AvisCreateManyInput | AvisCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Avis update
   */
  export type AvisUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * The data needed to update a Avis.
     */
    data: XOR<AvisUpdateInput, AvisUncheckedUpdateInput>
    /**
     * Choose, which Avis to update.
     */
    where: AvisWhereUniqueInput
  }

  /**
   * Avis updateMany
   */
  export type AvisUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Avis.
     */
    data: XOR<AvisUpdateManyMutationInput, AvisUncheckedUpdateManyInput>
    /**
     * Filter which Avis to update
     */
    where?: AvisWhereInput
    /**
     * Limit how many Avis to update.
     */
    limit?: number
  }

  /**
   * Avis updateManyAndReturn
   */
  export type AvisUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * The data used to update Avis.
     */
    data: XOR<AvisUpdateManyMutationInput, AvisUncheckedUpdateManyInput>
    /**
     * Filter which Avis to update
     */
    where?: AvisWhereInput
    /**
     * Limit how many Avis to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Avis upsert
   */
  export type AvisUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * The filter to search for the Avis to update in case it exists.
     */
    where: AvisWhereUniqueInput
    /**
     * In case the Avis found by the `where` argument doesn't exist, create a new Avis with this data.
     */
    create: XOR<AvisCreateInput, AvisUncheckedCreateInput>
    /**
     * In case the Avis was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AvisUpdateInput, AvisUncheckedUpdateInput>
  }

  /**
   * Avis delete
   */
  export type AvisDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
    /**
     * Filter which Avis to delete.
     */
    where: AvisWhereUniqueInput
  }

  /**
   * Avis deleteMany
   */
  export type AvisDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Avis to delete
     */
    where?: AvisWhereInput
    /**
     * Limit how many Avis to delete.
     */
    limit?: number
  }

  /**
   * Avis without action
   */
  export type AvisDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Avis
     */
    select?: AvisSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Avis
     */
    omit?: AvisOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AvisInclude<ExtArgs> | null
  }


  /**
   * Model Signalement
   */

  export type AggregateSignalement = {
    _count: SignalementCountAggregateOutputType | null
    _min: SignalementMinAggregateOutputType | null
    _max: SignalementMaxAggregateOutputType | null
  }

  export type SignalementMinAggregateOutputType = {
    id: string | null
    motif: string | null
    description: string | null
    statut: $Enums.StatutSignalement | null
    particulierId: string | null
    demandeId: string | null
    createdAt: Date | null
  }

  export type SignalementMaxAggregateOutputType = {
    id: string | null
    motif: string | null
    description: string | null
    statut: $Enums.StatutSignalement | null
    particulierId: string | null
    demandeId: string | null
    createdAt: Date | null
  }

  export type SignalementCountAggregateOutputType = {
    id: number
    motif: number
    description: number
    statut: number
    particulierId: number
    demandeId: number
    createdAt: number
    _all: number
  }


  export type SignalementMinAggregateInputType = {
    id?: true
    motif?: true
    description?: true
    statut?: true
    particulierId?: true
    demandeId?: true
    createdAt?: true
  }

  export type SignalementMaxAggregateInputType = {
    id?: true
    motif?: true
    description?: true
    statut?: true
    particulierId?: true
    demandeId?: true
    createdAt?: true
  }

  export type SignalementCountAggregateInputType = {
    id?: true
    motif?: true
    description?: true
    statut?: true
    particulierId?: true
    demandeId?: true
    createdAt?: true
    _all?: true
  }

  export type SignalementAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Signalement to aggregate.
     */
    where?: SignalementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Signalements to fetch.
     */
    orderBy?: SignalementOrderByWithRelationInput | SignalementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SignalementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Signalements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Signalements
    **/
    _count?: true | SignalementCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SignalementMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SignalementMaxAggregateInputType
  }

  export type GetSignalementAggregateType<T extends SignalementAggregateArgs> = {
        [P in keyof T & keyof AggregateSignalement]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSignalement[P]>
      : GetScalarType<T[P], AggregateSignalement[P]>
  }




  export type SignalementGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SignalementWhereInput
    orderBy?: SignalementOrderByWithAggregationInput | SignalementOrderByWithAggregationInput[]
    by: SignalementScalarFieldEnum[] | SignalementScalarFieldEnum
    having?: SignalementScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SignalementCountAggregateInputType | true
    _min?: SignalementMinAggregateInputType
    _max?: SignalementMaxAggregateInputType
  }

  export type SignalementGroupByOutputType = {
    id: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    particulierId: string
    demandeId: string
    createdAt: Date
    _count: SignalementCountAggregateOutputType | null
    _min: SignalementMinAggregateOutputType | null
    _max: SignalementMaxAggregateOutputType | null
  }

  type GetSignalementGroupByPayload<T extends SignalementGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SignalementGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SignalementGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SignalementGroupByOutputType[P]>
            : GetScalarType<T[P], SignalementGroupByOutputType[P]>
        }
      >
    >


  export type SignalementSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    motif?: boolean
    description?: boolean
    statut?: boolean
    particulierId?: boolean
    demandeId?: boolean
    createdAt?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["signalement"]>

  export type SignalementSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    motif?: boolean
    description?: boolean
    statut?: boolean
    particulierId?: boolean
    demandeId?: boolean
    createdAt?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["signalement"]>

  export type SignalementSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    motif?: boolean
    description?: boolean
    statut?: boolean
    particulierId?: boolean
    demandeId?: boolean
    createdAt?: boolean
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["signalement"]>

  export type SignalementSelectScalar = {
    id?: boolean
    motif?: boolean
    description?: boolean
    statut?: boolean
    particulierId?: boolean
    demandeId?: boolean
    createdAt?: boolean
  }

  export type SignalementOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "motif" | "description" | "statut" | "particulierId" | "demandeId" | "createdAt", ExtArgs["result"]["signalement"]>
  export type SignalementInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
  }
  export type SignalementIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
  }
  export type SignalementIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    particulier?: boolean | ParticulierDefaultArgs<ExtArgs>
    demande?: boolean | DemandeInterventionDefaultArgs<ExtArgs>
  }

  export type $SignalementPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Signalement"
    objects: {
      particulier: Prisma.$ParticulierPayload<ExtArgs>
      demande: Prisma.$DemandeInterventionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      motif: string
      description: string
      statut: $Enums.StatutSignalement
      particulierId: string
      demandeId: string
      createdAt: Date
    }, ExtArgs["result"]["signalement"]>
    composites: {}
  }

  type SignalementGetPayload<S extends boolean | null | undefined | SignalementDefaultArgs> = $Result.GetResult<Prisma.$SignalementPayload, S>

  type SignalementCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SignalementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SignalementCountAggregateInputType | true
    }

  export interface SignalementDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Signalement'], meta: { name: 'Signalement' } }
    /**
     * Find zero or one Signalement that matches the filter.
     * @param {SignalementFindUniqueArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SignalementFindUniqueArgs>(args: SelectSubset<T, SignalementFindUniqueArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Signalement that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SignalementFindUniqueOrThrowArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SignalementFindUniqueOrThrowArgs>(args: SelectSubset<T, SignalementFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Signalement that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementFindFirstArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SignalementFindFirstArgs>(args?: SelectSubset<T, SignalementFindFirstArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Signalement that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementFindFirstOrThrowArgs} args - Arguments to find a Signalement
     * @example
     * // Get one Signalement
     * const signalement = await prisma.signalement.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SignalementFindFirstOrThrowArgs>(args?: SelectSubset<T, SignalementFindFirstOrThrowArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Signalements that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Signalements
     * const signalements = await prisma.signalement.findMany()
     * 
     * // Get first 10 Signalements
     * const signalements = await prisma.signalement.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const signalementWithIdOnly = await prisma.signalement.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SignalementFindManyArgs>(args?: SelectSubset<T, SignalementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Signalement.
     * @param {SignalementCreateArgs} args - Arguments to create a Signalement.
     * @example
     * // Create one Signalement
     * const Signalement = await prisma.signalement.create({
     *   data: {
     *     // ... data to create a Signalement
     *   }
     * })
     * 
     */
    create<T extends SignalementCreateArgs>(args: SelectSubset<T, SignalementCreateArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Signalements.
     * @param {SignalementCreateManyArgs} args - Arguments to create many Signalements.
     * @example
     * // Create many Signalements
     * const signalement = await prisma.signalement.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SignalementCreateManyArgs>(args?: SelectSubset<T, SignalementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Signalements and returns the data saved in the database.
     * @param {SignalementCreateManyAndReturnArgs} args - Arguments to create many Signalements.
     * @example
     * // Create many Signalements
     * const signalement = await prisma.signalement.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Signalements and only return the `id`
     * const signalementWithIdOnly = await prisma.signalement.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SignalementCreateManyAndReturnArgs>(args?: SelectSubset<T, SignalementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Signalement.
     * @param {SignalementDeleteArgs} args - Arguments to delete one Signalement.
     * @example
     * // Delete one Signalement
     * const Signalement = await prisma.signalement.delete({
     *   where: {
     *     // ... filter to delete one Signalement
     *   }
     * })
     * 
     */
    delete<T extends SignalementDeleteArgs>(args: SelectSubset<T, SignalementDeleteArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Signalement.
     * @param {SignalementUpdateArgs} args - Arguments to update one Signalement.
     * @example
     * // Update one Signalement
     * const signalement = await prisma.signalement.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SignalementUpdateArgs>(args: SelectSubset<T, SignalementUpdateArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Signalements.
     * @param {SignalementDeleteManyArgs} args - Arguments to filter Signalements to delete.
     * @example
     * // Delete a few Signalements
     * const { count } = await prisma.signalement.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SignalementDeleteManyArgs>(args?: SelectSubset<T, SignalementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Signalements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Signalements
     * const signalement = await prisma.signalement.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SignalementUpdateManyArgs>(args: SelectSubset<T, SignalementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Signalements and returns the data updated in the database.
     * @param {SignalementUpdateManyAndReturnArgs} args - Arguments to update many Signalements.
     * @example
     * // Update many Signalements
     * const signalement = await prisma.signalement.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Signalements and only return the `id`
     * const signalementWithIdOnly = await prisma.signalement.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SignalementUpdateManyAndReturnArgs>(args: SelectSubset<T, SignalementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Signalement.
     * @param {SignalementUpsertArgs} args - Arguments to update or create a Signalement.
     * @example
     * // Update or create a Signalement
     * const signalement = await prisma.signalement.upsert({
     *   create: {
     *     // ... data to create a Signalement
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Signalement we want to update
     *   }
     * })
     */
    upsert<T extends SignalementUpsertArgs>(args: SelectSubset<T, SignalementUpsertArgs<ExtArgs>>): Prisma__SignalementClient<$Result.GetResult<Prisma.$SignalementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Signalements.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementCountArgs} args - Arguments to filter Signalements to count.
     * @example
     * // Count the number of Signalements
     * const count = await prisma.signalement.count({
     *   where: {
     *     // ... the filter for the Signalements we want to count
     *   }
     * })
    **/
    count<T extends SignalementCountArgs>(
      args?: Subset<T, SignalementCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SignalementCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Signalement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SignalementAggregateArgs>(args: Subset<T, SignalementAggregateArgs>): Prisma.PrismaPromise<GetSignalementAggregateType<T>>

    /**
     * Group by Signalement.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignalementGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SignalementGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SignalementGroupByArgs['orderBy'] }
        : { orderBy?: SignalementGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SignalementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSignalementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Signalement model
   */
  readonly fields: SignalementFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Signalement.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SignalementClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    particulier<T extends ParticulierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ParticulierDefaultArgs<ExtArgs>>): Prisma__ParticulierClient<$Result.GetResult<Prisma.$ParticulierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    demande<T extends DemandeInterventionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, DemandeInterventionDefaultArgs<ExtArgs>>): Prisma__DemandeInterventionClient<$Result.GetResult<Prisma.$DemandeInterventionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Signalement model
   */
  interface SignalementFieldRefs {
    readonly id: FieldRef<"Signalement", 'String'>
    readonly motif: FieldRef<"Signalement", 'String'>
    readonly description: FieldRef<"Signalement", 'String'>
    readonly statut: FieldRef<"Signalement", 'StatutSignalement'>
    readonly particulierId: FieldRef<"Signalement", 'String'>
    readonly demandeId: FieldRef<"Signalement", 'String'>
    readonly createdAt: FieldRef<"Signalement", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Signalement findUnique
   */
  export type SignalementFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * Filter, which Signalement to fetch.
     */
    where: SignalementWhereUniqueInput
  }

  /**
   * Signalement findUniqueOrThrow
   */
  export type SignalementFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * Filter, which Signalement to fetch.
     */
    where: SignalementWhereUniqueInput
  }

  /**
   * Signalement findFirst
   */
  export type SignalementFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * Filter, which Signalement to fetch.
     */
    where?: SignalementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Signalements to fetch.
     */
    orderBy?: SignalementOrderByWithRelationInput | SignalementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Signalements.
     */
    cursor?: SignalementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Signalements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Signalements.
     */
    distinct?: SignalementScalarFieldEnum | SignalementScalarFieldEnum[]
  }

  /**
   * Signalement findFirstOrThrow
   */
  export type SignalementFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * Filter, which Signalement to fetch.
     */
    where?: SignalementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Signalements to fetch.
     */
    orderBy?: SignalementOrderByWithRelationInput | SignalementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Signalements.
     */
    cursor?: SignalementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Signalements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Signalements.
     */
    distinct?: SignalementScalarFieldEnum | SignalementScalarFieldEnum[]
  }

  /**
   * Signalement findMany
   */
  export type SignalementFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * Filter, which Signalements to fetch.
     */
    where?: SignalementWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Signalements to fetch.
     */
    orderBy?: SignalementOrderByWithRelationInput | SignalementOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Signalements.
     */
    cursor?: SignalementWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Signalements from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Signalements.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Signalements.
     */
    distinct?: SignalementScalarFieldEnum | SignalementScalarFieldEnum[]
  }

  /**
   * Signalement create
   */
  export type SignalementCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * The data needed to create a Signalement.
     */
    data: XOR<SignalementCreateInput, SignalementUncheckedCreateInput>
  }

  /**
   * Signalement createMany
   */
  export type SignalementCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Signalements.
     */
    data: SignalementCreateManyInput | SignalementCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Signalement createManyAndReturn
   */
  export type SignalementCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * The data used to create many Signalements.
     */
    data: SignalementCreateManyInput | SignalementCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Signalement update
   */
  export type SignalementUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * The data needed to update a Signalement.
     */
    data: XOR<SignalementUpdateInput, SignalementUncheckedUpdateInput>
    /**
     * Choose, which Signalement to update.
     */
    where: SignalementWhereUniqueInput
  }

  /**
   * Signalement updateMany
   */
  export type SignalementUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Signalements.
     */
    data: XOR<SignalementUpdateManyMutationInput, SignalementUncheckedUpdateManyInput>
    /**
     * Filter which Signalements to update
     */
    where?: SignalementWhereInput
    /**
     * Limit how many Signalements to update.
     */
    limit?: number
  }

  /**
   * Signalement updateManyAndReturn
   */
  export type SignalementUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * The data used to update Signalements.
     */
    data: XOR<SignalementUpdateManyMutationInput, SignalementUncheckedUpdateManyInput>
    /**
     * Filter which Signalements to update
     */
    where?: SignalementWhereInput
    /**
     * Limit how many Signalements to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Signalement upsert
   */
  export type SignalementUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * The filter to search for the Signalement to update in case it exists.
     */
    where: SignalementWhereUniqueInput
    /**
     * In case the Signalement found by the `where` argument doesn't exist, create a new Signalement with this data.
     */
    create: XOR<SignalementCreateInput, SignalementUncheckedCreateInput>
    /**
     * In case the Signalement was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SignalementUpdateInput, SignalementUncheckedUpdateInput>
  }

  /**
   * Signalement delete
   */
  export type SignalementDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
    /**
     * Filter which Signalement to delete.
     */
    where: SignalementWhereUniqueInput
  }

  /**
   * Signalement deleteMany
   */
  export type SignalementDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Signalements to delete
     */
    where?: SignalementWhereInput
    /**
     * Limit how many Signalements to delete.
     */
    limit?: number
  }

  /**
   * Signalement without action
   */
  export type SignalementDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Signalement
     */
    select?: SignalementSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Signalement
     */
    omit?: SignalementOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignalementInclude<ExtArgs> | null
  }


  /**
   * Model Support
   */

  export type AggregateSupport = {
    _count: SupportCountAggregateOutputType | null
    _min: SupportMinAggregateOutputType | null
    _max: SupportMaxAggregateOutputType | null
  }

  export type SupportMinAggregateOutputType = {
    id: string | null
    message: string | null
    statut: $Enums.StatutSupport | null
    dateCreation: Date | null
    dateReponse: Date | null
    utilisateurId: string | null
  }

  export type SupportMaxAggregateOutputType = {
    id: string | null
    message: string | null
    statut: $Enums.StatutSupport | null
    dateCreation: Date | null
    dateReponse: Date | null
    utilisateurId: string | null
  }

  export type SupportCountAggregateOutputType = {
    id: number
    message: number
    statut: number
    dateCreation: number
    dateReponse: number
    utilisateurId: number
    _all: number
  }


  export type SupportMinAggregateInputType = {
    id?: true
    message?: true
    statut?: true
    dateCreation?: true
    dateReponse?: true
    utilisateurId?: true
  }

  export type SupportMaxAggregateInputType = {
    id?: true
    message?: true
    statut?: true
    dateCreation?: true
    dateReponse?: true
    utilisateurId?: true
  }

  export type SupportCountAggregateInputType = {
    id?: true
    message?: true
    statut?: true
    dateCreation?: true
    dateReponse?: true
    utilisateurId?: true
    _all?: true
  }

  export type SupportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Support to aggregate.
     */
    where?: SupportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Supports to fetch.
     */
    orderBy?: SupportOrderByWithRelationInput | SupportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SupportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Supports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Supports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Supports
    **/
    _count?: true | SupportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SupportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SupportMaxAggregateInputType
  }

  export type GetSupportAggregateType<T extends SupportAggregateArgs> = {
        [P in keyof T & keyof AggregateSupport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSupport[P]>
      : GetScalarType<T[P], AggregateSupport[P]>
  }




  export type SupportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SupportWhereInput
    orderBy?: SupportOrderByWithAggregationInput | SupportOrderByWithAggregationInput[]
    by: SupportScalarFieldEnum[] | SupportScalarFieldEnum
    having?: SupportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SupportCountAggregateInputType | true
    _min?: SupportMinAggregateInputType
    _max?: SupportMaxAggregateInputType
  }

  export type SupportGroupByOutputType = {
    id: string
    message: string
    statut: $Enums.StatutSupport
    dateCreation: Date
    dateReponse: Date | null
    utilisateurId: string
    _count: SupportCountAggregateOutputType | null
    _min: SupportMinAggregateOutputType | null
    _max: SupportMaxAggregateOutputType | null
  }

  type GetSupportGroupByPayload<T extends SupportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SupportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SupportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SupportGroupByOutputType[P]>
            : GetScalarType<T[P], SupportGroupByOutputType[P]>
        }
      >
    >


  export type SupportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    statut?: boolean
    dateCreation?: boolean
    dateReponse?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["support"]>

  export type SupportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    statut?: boolean
    dateCreation?: boolean
    dateReponse?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["support"]>

  export type SupportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    message?: boolean
    statut?: boolean
    dateCreation?: boolean
    dateReponse?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["support"]>

  export type SupportSelectScalar = {
    id?: boolean
    message?: boolean
    statut?: boolean
    dateCreation?: boolean
    dateReponse?: boolean
    utilisateurId?: boolean
  }

  export type SupportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "message" | "statut" | "dateCreation" | "dateReponse" | "utilisateurId", ExtArgs["result"]["support"]>
  export type SupportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type SupportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type SupportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $SupportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Support"
    objects: {
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      message: string
      statut: $Enums.StatutSupport
      dateCreation: Date
      dateReponse: Date | null
      utilisateurId: string
    }, ExtArgs["result"]["support"]>
    composites: {}
  }

  type SupportGetPayload<S extends boolean | null | undefined | SupportDefaultArgs> = $Result.GetResult<Prisma.$SupportPayload, S>

  type SupportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SupportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SupportCountAggregateInputType | true
    }

  export interface SupportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Support'], meta: { name: 'Support' } }
    /**
     * Find zero or one Support that matches the filter.
     * @param {SupportFindUniqueArgs} args - Arguments to find a Support
     * @example
     * // Get one Support
     * const support = await prisma.support.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SupportFindUniqueArgs>(args: SelectSubset<T, SupportFindUniqueArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Support that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SupportFindUniqueOrThrowArgs} args - Arguments to find a Support
     * @example
     * // Get one Support
     * const support = await prisma.support.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SupportFindUniqueOrThrowArgs>(args: SelectSubset<T, SupportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Support that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFindFirstArgs} args - Arguments to find a Support
     * @example
     * // Get one Support
     * const support = await prisma.support.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SupportFindFirstArgs>(args?: SelectSubset<T, SupportFindFirstArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Support that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFindFirstOrThrowArgs} args - Arguments to find a Support
     * @example
     * // Get one Support
     * const support = await prisma.support.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SupportFindFirstOrThrowArgs>(args?: SelectSubset<T, SupportFindFirstOrThrowArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Supports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Supports
     * const supports = await prisma.support.findMany()
     * 
     * // Get first 10 Supports
     * const supports = await prisma.support.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const supportWithIdOnly = await prisma.support.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SupportFindManyArgs>(args?: SelectSubset<T, SupportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Support.
     * @param {SupportCreateArgs} args - Arguments to create a Support.
     * @example
     * // Create one Support
     * const Support = await prisma.support.create({
     *   data: {
     *     // ... data to create a Support
     *   }
     * })
     * 
     */
    create<T extends SupportCreateArgs>(args: SelectSubset<T, SupportCreateArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Supports.
     * @param {SupportCreateManyArgs} args - Arguments to create many Supports.
     * @example
     * // Create many Supports
     * const support = await prisma.support.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SupportCreateManyArgs>(args?: SelectSubset<T, SupportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Supports and returns the data saved in the database.
     * @param {SupportCreateManyAndReturnArgs} args - Arguments to create many Supports.
     * @example
     * // Create many Supports
     * const support = await prisma.support.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Supports and only return the `id`
     * const supportWithIdOnly = await prisma.support.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SupportCreateManyAndReturnArgs>(args?: SelectSubset<T, SupportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Support.
     * @param {SupportDeleteArgs} args - Arguments to delete one Support.
     * @example
     * // Delete one Support
     * const Support = await prisma.support.delete({
     *   where: {
     *     // ... filter to delete one Support
     *   }
     * })
     * 
     */
    delete<T extends SupportDeleteArgs>(args: SelectSubset<T, SupportDeleteArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Support.
     * @param {SupportUpdateArgs} args - Arguments to update one Support.
     * @example
     * // Update one Support
     * const support = await prisma.support.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SupportUpdateArgs>(args: SelectSubset<T, SupportUpdateArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Supports.
     * @param {SupportDeleteManyArgs} args - Arguments to filter Supports to delete.
     * @example
     * // Delete a few Supports
     * const { count } = await prisma.support.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SupportDeleteManyArgs>(args?: SelectSubset<T, SupportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Supports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Supports
     * const support = await prisma.support.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SupportUpdateManyArgs>(args: SelectSubset<T, SupportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Supports and returns the data updated in the database.
     * @param {SupportUpdateManyAndReturnArgs} args - Arguments to update many Supports.
     * @example
     * // Update many Supports
     * const support = await prisma.support.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Supports and only return the `id`
     * const supportWithIdOnly = await prisma.support.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SupportUpdateManyAndReturnArgs>(args: SelectSubset<T, SupportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Support.
     * @param {SupportUpsertArgs} args - Arguments to update or create a Support.
     * @example
     * // Update or create a Support
     * const support = await prisma.support.upsert({
     *   create: {
     *     // ... data to create a Support
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Support we want to update
     *   }
     * })
     */
    upsert<T extends SupportUpsertArgs>(args: SelectSubset<T, SupportUpsertArgs<ExtArgs>>): Prisma__SupportClient<$Result.GetResult<Prisma.$SupportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Supports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportCountArgs} args - Arguments to filter Supports to count.
     * @example
     * // Count the number of Supports
     * const count = await prisma.support.count({
     *   where: {
     *     // ... the filter for the Supports we want to count
     *   }
     * })
    **/
    count<T extends SupportCountArgs>(
      args?: Subset<T, SupportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SupportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Support.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SupportAggregateArgs>(args: Subset<T, SupportAggregateArgs>): Prisma.PrismaPromise<GetSupportAggregateType<T>>

    /**
     * Group by Support.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SupportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SupportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SupportGroupByArgs['orderBy'] }
        : { orderBy?: SupportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SupportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSupportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Support model
   */
  readonly fields: SupportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Support.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SupportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    utilisateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Support model
   */
  interface SupportFieldRefs {
    readonly id: FieldRef<"Support", 'String'>
    readonly message: FieldRef<"Support", 'String'>
    readonly statut: FieldRef<"Support", 'StatutSupport'>
    readonly dateCreation: FieldRef<"Support", 'DateTime'>
    readonly dateReponse: FieldRef<"Support", 'DateTime'>
    readonly utilisateurId: FieldRef<"Support", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Support findUnique
   */
  export type SupportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * Filter, which Support to fetch.
     */
    where: SupportWhereUniqueInput
  }

  /**
   * Support findUniqueOrThrow
   */
  export type SupportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * Filter, which Support to fetch.
     */
    where: SupportWhereUniqueInput
  }

  /**
   * Support findFirst
   */
  export type SupportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * Filter, which Support to fetch.
     */
    where?: SupportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Supports to fetch.
     */
    orderBy?: SupportOrderByWithRelationInput | SupportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Supports.
     */
    cursor?: SupportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Supports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Supports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Supports.
     */
    distinct?: SupportScalarFieldEnum | SupportScalarFieldEnum[]
  }

  /**
   * Support findFirstOrThrow
   */
  export type SupportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * Filter, which Support to fetch.
     */
    where?: SupportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Supports to fetch.
     */
    orderBy?: SupportOrderByWithRelationInput | SupportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Supports.
     */
    cursor?: SupportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Supports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Supports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Supports.
     */
    distinct?: SupportScalarFieldEnum | SupportScalarFieldEnum[]
  }

  /**
   * Support findMany
   */
  export type SupportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * Filter, which Supports to fetch.
     */
    where?: SupportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Supports to fetch.
     */
    orderBy?: SupportOrderByWithRelationInput | SupportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Supports.
     */
    cursor?: SupportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Supports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Supports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Supports.
     */
    distinct?: SupportScalarFieldEnum | SupportScalarFieldEnum[]
  }

  /**
   * Support create
   */
  export type SupportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * The data needed to create a Support.
     */
    data: XOR<SupportCreateInput, SupportUncheckedCreateInput>
  }

  /**
   * Support createMany
   */
  export type SupportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Supports.
     */
    data: SupportCreateManyInput | SupportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Support createManyAndReturn
   */
  export type SupportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * The data used to create many Supports.
     */
    data: SupportCreateManyInput | SupportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Support update
   */
  export type SupportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * The data needed to update a Support.
     */
    data: XOR<SupportUpdateInput, SupportUncheckedUpdateInput>
    /**
     * Choose, which Support to update.
     */
    where: SupportWhereUniqueInput
  }

  /**
   * Support updateMany
   */
  export type SupportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Supports.
     */
    data: XOR<SupportUpdateManyMutationInput, SupportUncheckedUpdateManyInput>
    /**
     * Filter which Supports to update
     */
    where?: SupportWhereInput
    /**
     * Limit how many Supports to update.
     */
    limit?: number
  }

  /**
   * Support updateManyAndReturn
   */
  export type SupportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * The data used to update Supports.
     */
    data: XOR<SupportUpdateManyMutationInput, SupportUncheckedUpdateManyInput>
    /**
     * Filter which Supports to update
     */
    where?: SupportWhereInput
    /**
     * Limit how many Supports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Support upsert
   */
  export type SupportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * The filter to search for the Support to update in case it exists.
     */
    where: SupportWhereUniqueInput
    /**
     * In case the Support found by the `where` argument doesn't exist, create a new Support with this data.
     */
    create: XOR<SupportCreateInput, SupportUncheckedCreateInput>
    /**
     * In case the Support was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SupportUpdateInput, SupportUncheckedUpdateInput>
  }

  /**
   * Support delete
   */
  export type SupportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
    /**
     * Filter which Support to delete.
     */
    where: SupportWhereUniqueInput
  }

  /**
   * Support deleteMany
   */
  export type SupportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Supports to delete
     */
    where?: SupportWhereInput
    /**
     * Limit how many Supports to delete.
     */
    limit?: number
  }

  /**
   * Support without action
   */
  export type SupportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Support
     */
    select?: SupportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Support
     */
    omit?: SupportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SupportInclude<ExtArgs> | null
  }


  /**
   * Model Administrateur
   */

  export type AggregateAdministrateur = {
    _count: AdministrateurCountAggregateOutputType | null
    _min: AdministrateurMinAggregateOutputType | null
    _max: AdministrateurMaxAggregateOutputType | null
  }

  export type AdministrateurMinAggregateOutputType = {
    id: string | null
    coordonnees: string | null
    utilisateurId: string | null
  }

  export type AdministrateurMaxAggregateOutputType = {
    id: string | null
    coordonnees: string | null
    utilisateurId: string | null
  }

  export type AdministrateurCountAggregateOutputType = {
    id: number
    coordonnees: number
    utilisateurId: number
    _all: number
  }


  export type AdministrateurMinAggregateInputType = {
    id?: true
    coordonnees?: true
    utilisateurId?: true
  }

  export type AdministrateurMaxAggregateInputType = {
    id?: true
    coordonnees?: true
    utilisateurId?: true
  }

  export type AdministrateurCountAggregateInputType = {
    id?: true
    coordonnees?: true
    utilisateurId?: true
    _all?: true
  }

  export type AdministrateurAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Administrateur to aggregate.
     */
    where?: AdministrateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Administrateurs to fetch.
     */
    orderBy?: AdministrateurOrderByWithRelationInput | AdministrateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AdministrateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Administrateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Administrateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Administrateurs
    **/
    _count?: true | AdministrateurCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AdministrateurMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AdministrateurMaxAggregateInputType
  }

  export type GetAdministrateurAggregateType<T extends AdministrateurAggregateArgs> = {
        [P in keyof T & keyof AggregateAdministrateur]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAdministrateur[P]>
      : GetScalarType<T[P], AggregateAdministrateur[P]>
  }




  export type AdministrateurGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AdministrateurWhereInput
    orderBy?: AdministrateurOrderByWithAggregationInput | AdministrateurOrderByWithAggregationInput[]
    by: AdministrateurScalarFieldEnum[] | AdministrateurScalarFieldEnum
    having?: AdministrateurScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AdministrateurCountAggregateInputType | true
    _min?: AdministrateurMinAggregateInputType
    _max?: AdministrateurMaxAggregateInputType
  }

  export type AdministrateurGroupByOutputType = {
    id: string
    coordonnees: string | null
    utilisateurId: string
    _count: AdministrateurCountAggregateOutputType | null
    _min: AdministrateurMinAggregateOutputType | null
    _max: AdministrateurMaxAggregateOutputType | null
  }

  type GetAdministrateurGroupByPayload<T extends AdministrateurGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AdministrateurGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AdministrateurGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AdministrateurGroupByOutputType[P]>
            : GetScalarType<T[P], AdministrateurGroupByOutputType[P]>
        }
      >
    >


  export type AdministrateurSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coordonnees?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["administrateur"]>

  export type AdministrateurSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coordonnees?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["administrateur"]>

  export type AdministrateurSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    coordonnees?: boolean
    utilisateurId?: boolean
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["administrateur"]>

  export type AdministrateurSelectScalar = {
    id?: boolean
    coordonnees?: boolean
    utilisateurId?: boolean
  }

  export type AdministrateurOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "coordonnees" | "utilisateurId", ExtArgs["result"]["administrateur"]>
  export type AdministrateurInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type AdministrateurIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }
  export type AdministrateurIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    utilisateur?: boolean | UtilisateurDefaultArgs<ExtArgs>
  }

  export type $AdministrateurPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Administrateur"
    objects: {
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      coordonnees: string | null
      utilisateurId: string
    }, ExtArgs["result"]["administrateur"]>
    composites: {}
  }

  type AdministrateurGetPayload<S extends boolean | null | undefined | AdministrateurDefaultArgs> = $Result.GetResult<Prisma.$AdministrateurPayload, S>

  type AdministrateurCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AdministrateurFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AdministrateurCountAggregateInputType | true
    }

  export interface AdministrateurDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Administrateur'], meta: { name: 'Administrateur' } }
    /**
     * Find zero or one Administrateur that matches the filter.
     * @param {AdministrateurFindUniqueArgs} args - Arguments to find a Administrateur
     * @example
     * // Get one Administrateur
     * const administrateur = await prisma.administrateur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdministrateurFindUniqueArgs>(args: SelectSubset<T, AdministrateurFindUniqueArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Administrateur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdministrateurFindUniqueOrThrowArgs} args - Arguments to find a Administrateur
     * @example
     * // Get one Administrateur
     * const administrateur = await prisma.administrateur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdministrateurFindUniqueOrThrowArgs>(args: SelectSubset<T, AdministrateurFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Administrateur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdministrateurFindFirstArgs} args - Arguments to find a Administrateur
     * @example
     * // Get one Administrateur
     * const administrateur = await prisma.administrateur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdministrateurFindFirstArgs>(args?: SelectSubset<T, AdministrateurFindFirstArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Administrateur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdministrateurFindFirstOrThrowArgs} args - Arguments to find a Administrateur
     * @example
     * // Get one Administrateur
     * const administrateur = await prisma.administrateur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdministrateurFindFirstOrThrowArgs>(args?: SelectSubset<T, AdministrateurFindFirstOrThrowArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Administrateurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdministrateurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Administrateurs
     * const administrateurs = await prisma.administrateur.findMany()
     * 
     * // Get first 10 Administrateurs
     * const administrateurs = await prisma.administrateur.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const administrateurWithIdOnly = await prisma.administrateur.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AdministrateurFindManyArgs>(args?: SelectSubset<T, AdministrateurFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Administrateur.
     * @param {AdministrateurCreateArgs} args - Arguments to create a Administrateur.
     * @example
     * // Create one Administrateur
     * const Administrateur = await prisma.administrateur.create({
     *   data: {
     *     // ... data to create a Administrateur
     *   }
     * })
     * 
     */
    create<T extends AdministrateurCreateArgs>(args: SelectSubset<T, AdministrateurCreateArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Administrateurs.
     * @param {AdministrateurCreateManyArgs} args - Arguments to create many Administrateurs.
     * @example
     * // Create many Administrateurs
     * const administrateur = await prisma.administrateur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AdministrateurCreateManyArgs>(args?: SelectSubset<T, AdministrateurCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Administrateurs and returns the data saved in the database.
     * @param {AdministrateurCreateManyAndReturnArgs} args - Arguments to create many Administrateurs.
     * @example
     * // Create many Administrateurs
     * const administrateur = await prisma.administrateur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Administrateurs and only return the `id`
     * const administrateurWithIdOnly = await prisma.administrateur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AdministrateurCreateManyAndReturnArgs>(args?: SelectSubset<T, AdministrateurCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Administrateur.
     * @param {AdministrateurDeleteArgs} args - Arguments to delete one Administrateur.
     * @example
     * // Delete one Administrateur
     * const Administrateur = await prisma.administrateur.delete({
     *   where: {
     *     // ... filter to delete one Administrateur
     *   }
     * })
     * 
     */
    delete<T extends AdministrateurDeleteArgs>(args: SelectSubset<T, AdministrateurDeleteArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Administrateur.
     * @param {AdministrateurUpdateArgs} args - Arguments to update one Administrateur.
     * @example
     * // Update one Administrateur
     * const administrateur = await prisma.administrateur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AdministrateurUpdateArgs>(args: SelectSubset<T, AdministrateurUpdateArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Administrateurs.
     * @param {AdministrateurDeleteManyArgs} args - Arguments to filter Administrateurs to delete.
     * @example
     * // Delete a few Administrateurs
     * const { count } = await prisma.administrateur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AdministrateurDeleteManyArgs>(args?: SelectSubset<T, AdministrateurDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Administrateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdministrateurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Administrateurs
     * const administrateur = await prisma.administrateur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AdministrateurUpdateManyArgs>(args: SelectSubset<T, AdministrateurUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Administrateurs and returns the data updated in the database.
     * @param {AdministrateurUpdateManyAndReturnArgs} args - Arguments to update many Administrateurs.
     * @example
     * // Update many Administrateurs
     * const administrateur = await prisma.administrateur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Administrateurs and only return the `id`
     * const administrateurWithIdOnly = await prisma.administrateur.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AdministrateurUpdateManyAndReturnArgs>(args: SelectSubset<T, AdministrateurUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Administrateur.
     * @param {AdministrateurUpsertArgs} args - Arguments to update or create a Administrateur.
     * @example
     * // Update or create a Administrateur
     * const administrateur = await prisma.administrateur.upsert({
     *   create: {
     *     // ... data to create a Administrateur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Administrateur we want to update
     *   }
     * })
     */
    upsert<T extends AdministrateurUpsertArgs>(args: SelectSubset<T, AdministrateurUpsertArgs<ExtArgs>>): Prisma__AdministrateurClient<$Result.GetResult<Prisma.$AdministrateurPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Administrateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdministrateurCountArgs} args - Arguments to filter Administrateurs to count.
     * @example
     * // Count the number of Administrateurs
     * const count = await prisma.administrateur.count({
     *   where: {
     *     // ... the filter for the Administrateurs we want to count
     *   }
     * })
    **/
    count<T extends AdministrateurCountArgs>(
      args?: Subset<T, AdministrateurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AdministrateurCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Administrateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdministrateurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AdministrateurAggregateArgs>(args: Subset<T, AdministrateurAggregateArgs>): Prisma.PrismaPromise<GetAdministrateurAggregateType<T>>

    /**
     * Group by Administrateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdministrateurGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AdministrateurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AdministrateurGroupByArgs['orderBy'] }
        : { orderBy?: AdministrateurGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AdministrateurGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdministrateurGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Administrateur model
   */
  readonly fields: AdministrateurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Administrateur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AdministrateurClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    utilisateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>): Prisma__UtilisateurClient<$Result.GetResult<Prisma.$UtilisateurPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Administrateur model
   */
  interface AdministrateurFieldRefs {
    readonly id: FieldRef<"Administrateur", 'String'>
    readonly coordonnees: FieldRef<"Administrateur", 'String'>
    readonly utilisateurId: FieldRef<"Administrateur", 'String'>
  }
    

  // Custom InputTypes
  /**
   * Administrateur findUnique
   */
  export type AdministrateurFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * Filter, which Administrateur to fetch.
     */
    where: AdministrateurWhereUniqueInput
  }

  /**
   * Administrateur findUniqueOrThrow
   */
  export type AdministrateurFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * Filter, which Administrateur to fetch.
     */
    where: AdministrateurWhereUniqueInput
  }

  /**
   * Administrateur findFirst
   */
  export type AdministrateurFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * Filter, which Administrateur to fetch.
     */
    where?: AdministrateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Administrateurs to fetch.
     */
    orderBy?: AdministrateurOrderByWithRelationInput | AdministrateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Administrateurs.
     */
    cursor?: AdministrateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Administrateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Administrateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Administrateurs.
     */
    distinct?: AdministrateurScalarFieldEnum | AdministrateurScalarFieldEnum[]
  }

  /**
   * Administrateur findFirstOrThrow
   */
  export type AdministrateurFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * Filter, which Administrateur to fetch.
     */
    where?: AdministrateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Administrateurs to fetch.
     */
    orderBy?: AdministrateurOrderByWithRelationInput | AdministrateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Administrateurs.
     */
    cursor?: AdministrateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Administrateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Administrateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Administrateurs.
     */
    distinct?: AdministrateurScalarFieldEnum | AdministrateurScalarFieldEnum[]
  }

  /**
   * Administrateur findMany
   */
  export type AdministrateurFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * Filter, which Administrateurs to fetch.
     */
    where?: AdministrateurWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Administrateurs to fetch.
     */
    orderBy?: AdministrateurOrderByWithRelationInput | AdministrateurOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Administrateurs.
     */
    cursor?: AdministrateurWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Administrateurs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Administrateurs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Administrateurs.
     */
    distinct?: AdministrateurScalarFieldEnum | AdministrateurScalarFieldEnum[]
  }

  /**
   * Administrateur create
   */
  export type AdministrateurCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * The data needed to create a Administrateur.
     */
    data: XOR<AdministrateurCreateInput, AdministrateurUncheckedCreateInput>
  }

  /**
   * Administrateur createMany
   */
  export type AdministrateurCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Administrateurs.
     */
    data: AdministrateurCreateManyInput | AdministrateurCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Administrateur createManyAndReturn
   */
  export type AdministrateurCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * The data used to create many Administrateurs.
     */
    data: AdministrateurCreateManyInput | AdministrateurCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Administrateur update
   */
  export type AdministrateurUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * The data needed to update a Administrateur.
     */
    data: XOR<AdministrateurUpdateInput, AdministrateurUncheckedUpdateInput>
    /**
     * Choose, which Administrateur to update.
     */
    where: AdministrateurWhereUniqueInput
  }

  /**
   * Administrateur updateMany
   */
  export type AdministrateurUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Administrateurs.
     */
    data: XOR<AdministrateurUpdateManyMutationInput, AdministrateurUncheckedUpdateManyInput>
    /**
     * Filter which Administrateurs to update
     */
    where?: AdministrateurWhereInput
    /**
     * Limit how many Administrateurs to update.
     */
    limit?: number
  }

  /**
   * Administrateur updateManyAndReturn
   */
  export type AdministrateurUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * The data used to update Administrateurs.
     */
    data: XOR<AdministrateurUpdateManyMutationInput, AdministrateurUncheckedUpdateManyInput>
    /**
     * Filter which Administrateurs to update
     */
    where?: AdministrateurWhereInput
    /**
     * Limit how many Administrateurs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Administrateur upsert
   */
  export type AdministrateurUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * The filter to search for the Administrateur to update in case it exists.
     */
    where: AdministrateurWhereUniqueInput
    /**
     * In case the Administrateur found by the `where` argument doesn't exist, create a new Administrateur with this data.
     */
    create: XOR<AdministrateurCreateInput, AdministrateurUncheckedCreateInput>
    /**
     * In case the Administrateur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AdministrateurUpdateInput, AdministrateurUncheckedUpdateInput>
  }

  /**
   * Administrateur delete
   */
  export type AdministrateurDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
    /**
     * Filter which Administrateur to delete.
     */
    where: AdministrateurWhereUniqueInput
  }

  /**
   * Administrateur deleteMany
   */
  export type AdministrateurDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Administrateurs to delete
     */
    where?: AdministrateurWhereInput
    /**
     * Limit how many Administrateurs to delete.
     */
    limit?: number
  }

  /**
   * Administrateur without action
   */
  export type AdministrateurDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Administrateur
     */
    select?: AdministrateurSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Administrateur
     */
    omit?: AdministrateurOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AdministrateurInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    email: 'email',
    password: 'password',
    firstName: 'firstName',
    lastName: 'lastName',
    isVerified: 'isVerified',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const ActivationTokenScalarFieldEnum: {
    id: 'id',
    token: 'token',
    userId: 'userId',
    used: 'used',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type ActivationTokenScalarFieldEnum = (typeof ActivationTokenScalarFieldEnum)[keyof typeof ActivationTokenScalarFieldEnum]


  export const UtilisateurScalarFieldEnum: {
    id: 'id',
    nom: 'nom',
    email: 'email',
    motDePasse: 'motDePasse',
    numTel: 'numTel',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UtilisateurScalarFieldEnum = (typeof UtilisateurScalarFieldEnum)[keyof typeof UtilisateurScalarFieldEnum]


  export const ParticulierScalarFieldEnum: {
    id: 'id',
    utilisateurId: 'utilisateurId'
  };

  export type ParticulierScalarFieldEnum = (typeof ParticulierScalarFieldEnum)[keyof typeof ParticulierScalarFieldEnum]


  export const TechnicienScalarFieldEnum: {
    id: 'id',
    tarifHoraire: 'tarifHoraire',
    disponibilite: 'disponibilite',
    adresse: 'adresse',
    photoProfil: 'photoProfil',
    statutTech: 'statutTech',
    cniRecto: 'cniRecto',
    cniVerso: 'cniVerso',
    dateInscription: 'dateInscription',
    utilisateurId: 'utilisateurId',
    createdAt: 'createdAt'
  };

  export type TechnicienScalarFieldEnum = (typeof TechnicienScalarFieldEnum)[keyof typeof TechnicienScalarFieldEnum]


  export const CompetenceScalarFieldEnum: {
    id: 'id',
    description: 'description',
    niveau: 'niveau',
    categorie: 'categorie'
  };

  export type CompetenceScalarFieldEnum = (typeof CompetenceScalarFieldEnum)[keyof typeof CompetenceScalarFieldEnum]


  export const ExperienceScalarFieldEnum: {
    id: 'id',
    nombreAnnees: 'nombreAnnees',
    description: 'description',
    periodeDebut: 'periodeDebut',
    periodeFin: 'periodeFin',
    technicienId: 'technicienId'
  };

  export type ExperienceScalarFieldEnum = (typeof ExperienceScalarFieldEnum)[keyof typeof ExperienceScalarFieldEnum]


  export const CategorieInterventionScalarFieldEnum: {
    id: 'id',
    description: 'description'
  };

  export type CategorieInterventionScalarFieldEnum = (typeof CategorieInterventionScalarFieldEnum)[keyof typeof CategorieInterventionScalarFieldEnum]


  export const DemandeInterventionScalarFieldEnum: {
    id: 'id',
    description: 'description',
    date: 'date',
    statut: 'statut',
    particulierId: 'particulierId',
    technicienId: 'technicienId',
    categorieId: 'categorieId',
    createdAt: 'createdAt'
  };

  export type DemandeInterventionScalarFieldEnum = (typeof DemandeInterventionScalarFieldEnum)[keyof typeof DemandeInterventionScalarFieldEnum]


  export const CandidatureScalarFieldEnum: {
    id: 'id',
    dateC: 'dateC',
    statut: 'statut',
    demandeId: 'demandeId',
    technicienId: 'technicienId'
  };

  export type CandidatureScalarFieldEnum = (typeof CandidatureScalarFieldEnum)[keyof typeof CandidatureScalarFieldEnum]


  export const AvisScalarFieldEnum: {
    id: 'id',
    note: 'note',
    commentaire: 'commentaire',
    date: 'date',
    particulierId: 'particulierId'
  };

  export type AvisScalarFieldEnum = (typeof AvisScalarFieldEnum)[keyof typeof AvisScalarFieldEnum]


  export const SignalementScalarFieldEnum: {
    id: 'id',
    motif: 'motif',
    description: 'description',
    statut: 'statut',
    particulierId: 'particulierId',
    demandeId: 'demandeId',
    createdAt: 'createdAt'
  };

  export type SignalementScalarFieldEnum = (typeof SignalementScalarFieldEnum)[keyof typeof SignalementScalarFieldEnum]


  export const SupportScalarFieldEnum: {
    id: 'id',
    message: 'message',
    statut: 'statut',
    dateCreation: 'dateCreation',
    dateReponse: 'dateReponse',
    utilisateurId: 'utilisateurId'
  };

  export type SupportScalarFieldEnum = (typeof SupportScalarFieldEnum)[keyof typeof SupportScalarFieldEnum]


  export const AdministrateurScalarFieldEnum: {
    id: 'id',
    coordonnees: 'coordonnees',
    utilisateurId: 'utilisateurId'
  };

  export type AdministrateurScalarFieldEnum = (typeof AdministrateurScalarFieldEnum)[keyof typeof AdministrateurScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'StatutDemande'
   */
  export type EnumStatutDemandeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutDemande'>
    


  /**
   * Reference to a field of type 'StatutDemande[]'
   */
  export type ListEnumStatutDemandeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutDemande[]'>
    


  /**
   * Reference to a field of type 'StatutCandidature'
   */
  export type EnumStatutCandidatureFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutCandidature'>
    


  /**
   * Reference to a field of type 'StatutCandidature[]'
   */
  export type ListEnumStatutCandidatureFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutCandidature[]'>
    


  /**
   * Reference to a field of type 'StatutSignalement'
   */
  export type EnumStatutSignalementFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutSignalement'>
    


  /**
   * Reference to a field of type 'StatutSignalement[]'
   */
  export type ListEnumStatutSignalementFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutSignalement[]'>
    


  /**
   * Reference to a field of type 'StatutSupport'
   */
  export type EnumStatutSupportFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutSupport'>
    


  /**
   * Reference to a field of type 'StatutSupport[]'
   */
  export type ListEnumStatutSupportFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutSupport[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    password?: StringFilter<"User"> | string
    firstName?: StringNullableFilter<"User"> | string | null
    lastName?: StringNullableFilter<"User"> | string | null
    isVerified?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    activationTokens?: ActivationTokenListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    activationTokens?: ActivationTokenOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    password?: StringFilter<"User"> | string
    firstName?: StringNullableFilter<"User"> | string | null
    lastName?: StringNullableFilter<"User"> | string | null
    isVerified?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    activationTokens?: ActivationTokenListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrderInput | SortOrder
    lastName?: SortOrderInput | SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    password?: StringWithAggregatesFilter<"User"> | string
    firstName?: StringNullableWithAggregatesFilter<"User"> | string | null
    lastName?: StringNullableWithAggregatesFilter<"User"> | string | null
    isVerified?: BoolWithAggregatesFilter<"User"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type ActivationTokenWhereInput = {
    AND?: ActivationTokenWhereInput | ActivationTokenWhereInput[]
    OR?: ActivationTokenWhereInput[]
    NOT?: ActivationTokenWhereInput | ActivationTokenWhereInput[]
    id?: StringFilter<"ActivationToken"> | string
    token?: StringFilter<"ActivationToken"> | string
    userId?: StringFilter<"ActivationToken"> | string
    used?: BoolFilter<"ActivationToken"> | boolean
    expiresAt?: DateTimeFilter<"ActivationToken"> | Date | string
    createdAt?: DateTimeFilter<"ActivationToken"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type ActivationTokenOrderByWithRelationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    used?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type ActivationTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    token?: string
    AND?: ActivationTokenWhereInput | ActivationTokenWhereInput[]
    OR?: ActivationTokenWhereInput[]
    NOT?: ActivationTokenWhereInput | ActivationTokenWhereInput[]
    userId?: StringFilter<"ActivationToken"> | string
    used?: BoolFilter<"ActivationToken"> | boolean
    expiresAt?: DateTimeFilter<"ActivationToken"> | Date | string
    createdAt?: DateTimeFilter<"ActivationToken"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id" | "token">

  export type ActivationTokenOrderByWithAggregationInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    used?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: ActivationTokenCountOrderByAggregateInput
    _max?: ActivationTokenMaxOrderByAggregateInput
    _min?: ActivationTokenMinOrderByAggregateInput
  }

  export type ActivationTokenScalarWhereWithAggregatesInput = {
    AND?: ActivationTokenScalarWhereWithAggregatesInput | ActivationTokenScalarWhereWithAggregatesInput[]
    OR?: ActivationTokenScalarWhereWithAggregatesInput[]
    NOT?: ActivationTokenScalarWhereWithAggregatesInput | ActivationTokenScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"ActivationToken"> | string
    token?: StringWithAggregatesFilter<"ActivationToken"> | string
    userId?: StringWithAggregatesFilter<"ActivationToken"> | string
    used?: BoolWithAggregatesFilter<"ActivationToken"> | boolean
    expiresAt?: DateTimeWithAggregatesFilter<"ActivationToken"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"ActivationToken"> | Date | string
  }

  export type UtilisateurWhereInput = {
    AND?: UtilisateurWhereInput | UtilisateurWhereInput[]
    OR?: UtilisateurWhereInput[]
    NOT?: UtilisateurWhereInput | UtilisateurWhereInput[]
    id?: StringFilter<"Utilisateur"> | string
    nom?: StringFilter<"Utilisateur"> | string
    email?: StringFilter<"Utilisateur"> | string
    motDePasse?: StringFilter<"Utilisateur"> | string
    numTel?: StringNullableFilter<"Utilisateur"> | string | null
    role?: EnumRoleFilter<"Utilisateur"> | $Enums.Role
    createdAt?: DateTimeFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeFilter<"Utilisateur"> | Date | string
    particulier?: XOR<ParticulierNullableScalarRelationFilter, ParticulierWhereInput> | null
    technicien?: XOR<TechnicienNullableScalarRelationFilter, TechnicienWhereInput> | null
    administrateur?: XOR<AdministrateurNullableScalarRelationFilter, AdministrateurWhereInput> | null
    supports?: SupportListRelationFilter
  }

  export type UtilisateurOrderByWithRelationInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    motDePasse?: SortOrder
    numTel?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    particulier?: ParticulierOrderByWithRelationInput
    technicien?: TechnicienOrderByWithRelationInput
    administrateur?: AdministrateurOrderByWithRelationInput
    supports?: SupportOrderByRelationAggregateInput
  }

  export type UtilisateurWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UtilisateurWhereInput | UtilisateurWhereInput[]
    OR?: UtilisateurWhereInput[]
    NOT?: UtilisateurWhereInput | UtilisateurWhereInput[]
    nom?: StringFilter<"Utilisateur"> | string
    motDePasse?: StringFilter<"Utilisateur"> | string
    numTel?: StringNullableFilter<"Utilisateur"> | string | null
    role?: EnumRoleFilter<"Utilisateur"> | $Enums.Role
    createdAt?: DateTimeFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeFilter<"Utilisateur"> | Date | string
    particulier?: XOR<ParticulierNullableScalarRelationFilter, ParticulierWhereInput> | null
    technicien?: XOR<TechnicienNullableScalarRelationFilter, TechnicienWhereInput> | null
    administrateur?: XOR<AdministrateurNullableScalarRelationFilter, AdministrateurWhereInput> | null
    supports?: SupportListRelationFilter
  }, "id" | "email">

  export type UtilisateurOrderByWithAggregationInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    motDePasse?: SortOrder
    numTel?: SortOrderInput | SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UtilisateurCountOrderByAggregateInput
    _max?: UtilisateurMaxOrderByAggregateInput
    _min?: UtilisateurMinOrderByAggregateInput
  }

  export type UtilisateurScalarWhereWithAggregatesInput = {
    AND?: UtilisateurScalarWhereWithAggregatesInput | UtilisateurScalarWhereWithAggregatesInput[]
    OR?: UtilisateurScalarWhereWithAggregatesInput[]
    NOT?: UtilisateurScalarWhereWithAggregatesInput | UtilisateurScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Utilisateur"> | string
    nom?: StringWithAggregatesFilter<"Utilisateur"> | string
    email?: StringWithAggregatesFilter<"Utilisateur"> | string
    motDePasse?: StringWithAggregatesFilter<"Utilisateur"> | string
    numTel?: StringNullableWithAggregatesFilter<"Utilisateur"> | string | null
    role?: EnumRoleWithAggregatesFilter<"Utilisateur"> | $Enums.Role
    createdAt?: DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Utilisateur"> | Date | string
  }

  export type ParticulierWhereInput = {
    AND?: ParticulierWhereInput | ParticulierWhereInput[]
    OR?: ParticulierWhereInput[]
    NOT?: ParticulierWhereInput | ParticulierWhereInput[]
    id?: StringFilter<"Particulier"> | string
    utilisateurId?: StringFilter<"Particulier"> | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    demandes?: DemandeInterventionListRelationFilter
    avis?: AvisListRelationFilter
    signalements?: SignalementListRelationFilter
  }

  export type ParticulierOrderByWithRelationInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    utilisateur?: UtilisateurOrderByWithRelationInput
    demandes?: DemandeInterventionOrderByRelationAggregateInput
    avis?: AvisOrderByRelationAggregateInput
    signalements?: SignalementOrderByRelationAggregateInput
  }

  export type ParticulierWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    utilisateurId?: string
    AND?: ParticulierWhereInput | ParticulierWhereInput[]
    OR?: ParticulierWhereInput[]
    NOT?: ParticulierWhereInput | ParticulierWhereInput[]
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    demandes?: DemandeInterventionListRelationFilter
    avis?: AvisListRelationFilter
    signalements?: SignalementListRelationFilter
  }, "id" | "utilisateurId">

  export type ParticulierOrderByWithAggregationInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
    _count?: ParticulierCountOrderByAggregateInput
    _max?: ParticulierMaxOrderByAggregateInput
    _min?: ParticulierMinOrderByAggregateInput
  }

  export type ParticulierScalarWhereWithAggregatesInput = {
    AND?: ParticulierScalarWhereWithAggregatesInput | ParticulierScalarWhereWithAggregatesInput[]
    OR?: ParticulierScalarWhereWithAggregatesInput[]
    NOT?: ParticulierScalarWhereWithAggregatesInput | ParticulierScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Particulier"> | string
    utilisateurId?: StringWithAggregatesFilter<"Particulier"> | string
  }

  export type TechnicienWhereInput = {
    AND?: TechnicienWhereInput | TechnicienWhereInput[]
    OR?: TechnicienWhereInput[]
    NOT?: TechnicienWhereInput | TechnicienWhereInput[]
    id?: StringFilter<"Technicien"> | string
    tarifHoraire?: FloatNullableFilter<"Technicien"> | number | null
    disponibilite?: BoolFilter<"Technicien"> | boolean
    adresse?: StringNullableFilter<"Technicien"> | string | null
    photoProfil?: StringNullableFilter<"Technicien"> | string | null
    statutTech?: StringNullableFilter<"Technicien"> | string | null
    cniRecto?: StringNullableFilter<"Technicien"> | string | null
    cniVerso?: StringNullableFilter<"Technicien"> | string | null
    dateInscription?: DateTimeFilter<"Technicien"> | Date | string
    utilisateurId?: StringFilter<"Technicien"> | string
    createdAt?: DateTimeFilter<"Technicien"> | Date | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    candidatures?: CandidatureListRelationFilter
    competences?: CompetenceListRelationFilter
    experiences?: ExperienceListRelationFilter
    demandesTraitees?: DemandeInterventionListRelationFilter
  }

  export type TechnicienOrderByWithRelationInput = {
    id?: SortOrder
    tarifHoraire?: SortOrderInput | SortOrder
    disponibilite?: SortOrder
    adresse?: SortOrderInput | SortOrder
    photoProfil?: SortOrderInput | SortOrder
    statutTech?: SortOrderInput | SortOrder
    cniRecto?: SortOrderInput | SortOrder
    cniVerso?: SortOrderInput | SortOrder
    dateInscription?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
    utilisateur?: UtilisateurOrderByWithRelationInput
    candidatures?: CandidatureOrderByRelationAggregateInput
    competences?: CompetenceOrderByRelationAggregateInput
    experiences?: ExperienceOrderByRelationAggregateInput
    demandesTraitees?: DemandeInterventionOrderByRelationAggregateInput
  }

  export type TechnicienWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    utilisateurId?: string
    AND?: TechnicienWhereInput | TechnicienWhereInput[]
    OR?: TechnicienWhereInput[]
    NOT?: TechnicienWhereInput | TechnicienWhereInput[]
    tarifHoraire?: FloatNullableFilter<"Technicien"> | number | null
    disponibilite?: BoolFilter<"Technicien"> | boolean
    adresse?: StringNullableFilter<"Technicien"> | string | null
    photoProfil?: StringNullableFilter<"Technicien"> | string | null
    statutTech?: StringNullableFilter<"Technicien"> | string | null
    cniRecto?: StringNullableFilter<"Technicien"> | string | null
    cniVerso?: StringNullableFilter<"Technicien"> | string | null
    dateInscription?: DateTimeFilter<"Technicien"> | Date | string
    createdAt?: DateTimeFilter<"Technicien"> | Date | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
    candidatures?: CandidatureListRelationFilter
    competences?: CompetenceListRelationFilter
    experiences?: ExperienceListRelationFilter
    demandesTraitees?: DemandeInterventionListRelationFilter
  }, "id" | "utilisateurId">

  export type TechnicienOrderByWithAggregationInput = {
    id?: SortOrder
    tarifHoraire?: SortOrderInput | SortOrder
    disponibilite?: SortOrder
    adresse?: SortOrderInput | SortOrder
    photoProfil?: SortOrderInput | SortOrder
    statutTech?: SortOrderInput | SortOrder
    cniRecto?: SortOrderInput | SortOrder
    cniVerso?: SortOrderInput | SortOrder
    dateInscription?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
    _count?: TechnicienCountOrderByAggregateInput
    _avg?: TechnicienAvgOrderByAggregateInput
    _max?: TechnicienMaxOrderByAggregateInput
    _min?: TechnicienMinOrderByAggregateInput
    _sum?: TechnicienSumOrderByAggregateInput
  }

  export type TechnicienScalarWhereWithAggregatesInput = {
    AND?: TechnicienScalarWhereWithAggregatesInput | TechnicienScalarWhereWithAggregatesInput[]
    OR?: TechnicienScalarWhereWithAggregatesInput[]
    NOT?: TechnicienScalarWhereWithAggregatesInput | TechnicienScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Technicien"> | string
    tarifHoraire?: FloatNullableWithAggregatesFilter<"Technicien"> | number | null
    disponibilite?: BoolWithAggregatesFilter<"Technicien"> | boolean
    adresse?: StringNullableWithAggregatesFilter<"Technicien"> | string | null
    photoProfil?: StringNullableWithAggregatesFilter<"Technicien"> | string | null
    statutTech?: StringNullableWithAggregatesFilter<"Technicien"> | string | null
    cniRecto?: StringNullableWithAggregatesFilter<"Technicien"> | string | null
    cniVerso?: StringNullableWithAggregatesFilter<"Technicien"> | string | null
    dateInscription?: DateTimeWithAggregatesFilter<"Technicien"> | Date | string
    utilisateurId?: StringWithAggregatesFilter<"Technicien"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Technicien"> | Date | string
  }

  export type CompetenceWhereInput = {
    AND?: CompetenceWhereInput | CompetenceWhereInput[]
    OR?: CompetenceWhereInput[]
    NOT?: CompetenceWhereInput | CompetenceWhereInput[]
    id?: StringFilter<"Competence"> | string
    description?: StringFilter<"Competence"> | string
    niveau?: StringFilter<"Competence"> | string
    categorie?: StringFilter<"Competence"> | string
    techniciens?: TechnicienListRelationFilter
  }

  export type CompetenceOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    niveau?: SortOrder
    categorie?: SortOrder
    techniciens?: TechnicienOrderByRelationAggregateInput
  }

  export type CompetenceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CompetenceWhereInput | CompetenceWhereInput[]
    OR?: CompetenceWhereInput[]
    NOT?: CompetenceWhereInput | CompetenceWhereInput[]
    description?: StringFilter<"Competence"> | string
    niveau?: StringFilter<"Competence"> | string
    categorie?: StringFilter<"Competence"> | string
    techniciens?: TechnicienListRelationFilter
  }, "id">

  export type CompetenceOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    niveau?: SortOrder
    categorie?: SortOrder
    _count?: CompetenceCountOrderByAggregateInput
    _max?: CompetenceMaxOrderByAggregateInput
    _min?: CompetenceMinOrderByAggregateInput
  }

  export type CompetenceScalarWhereWithAggregatesInput = {
    AND?: CompetenceScalarWhereWithAggregatesInput | CompetenceScalarWhereWithAggregatesInput[]
    OR?: CompetenceScalarWhereWithAggregatesInput[]
    NOT?: CompetenceScalarWhereWithAggregatesInput | CompetenceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Competence"> | string
    description?: StringWithAggregatesFilter<"Competence"> | string
    niveau?: StringWithAggregatesFilter<"Competence"> | string
    categorie?: StringWithAggregatesFilter<"Competence"> | string
  }

  export type ExperienceWhereInput = {
    AND?: ExperienceWhereInput | ExperienceWhereInput[]
    OR?: ExperienceWhereInput[]
    NOT?: ExperienceWhereInput | ExperienceWhereInput[]
    id?: StringFilter<"Experience"> | string
    nombreAnnees?: IntFilter<"Experience"> | number
    description?: StringFilter<"Experience"> | string
    periodeDebut?: DateTimeFilter<"Experience"> | Date | string
    periodeFin?: DateTimeNullableFilter<"Experience"> | Date | string | null
    technicienId?: StringFilter<"Experience"> | string
    technicien?: XOR<TechnicienScalarRelationFilter, TechnicienWhereInput>
  }

  export type ExperienceOrderByWithRelationInput = {
    id?: SortOrder
    nombreAnnees?: SortOrder
    description?: SortOrder
    periodeDebut?: SortOrder
    periodeFin?: SortOrderInput | SortOrder
    technicienId?: SortOrder
    technicien?: TechnicienOrderByWithRelationInput
  }

  export type ExperienceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ExperienceWhereInput | ExperienceWhereInput[]
    OR?: ExperienceWhereInput[]
    NOT?: ExperienceWhereInput | ExperienceWhereInput[]
    nombreAnnees?: IntFilter<"Experience"> | number
    description?: StringFilter<"Experience"> | string
    periodeDebut?: DateTimeFilter<"Experience"> | Date | string
    periodeFin?: DateTimeNullableFilter<"Experience"> | Date | string | null
    technicienId?: StringFilter<"Experience"> | string
    technicien?: XOR<TechnicienScalarRelationFilter, TechnicienWhereInput>
  }, "id">

  export type ExperienceOrderByWithAggregationInput = {
    id?: SortOrder
    nombreAnnees?: SortOrder
    description?: SortOrder
    periodeDebut?: SortOrder
    periodeFin?: SortOrderInput | SortOrder
    technicienId?: SortOrder
    _count?: ExperienceCountOrderByAggregateInput
    _avg?: ExperienceAvgOrderByAggregateInput
    _max?: ExperienceMaxOrderByAggregateInput
    _min?: ExperienceMinOrderByAggregateInput
    _sum?: ExperienceSumOrderByAggregateInput
  }

  export type ExperienceScalarWhereWithAggregatesInput = {
    AND?: ExperienceScalarWhereWithAggregatesInput | ExperienceScalarWhereWithAggregatesInput[]
    OR?: ExperienceScalarWhereWithAggregatesInput[]
    NOT?: ExperienceScalarWhereWithAggregatesInput | ExperienceScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Experience"> | string
    nombreAnnees?: IntWithAggregatesFilter<"Experience"> | number
    description?: StringWithAggregatesFilter<"Experience"> | string
    periodeDebut?: DateTimeWithAggregatesFilter<"Experience"> | Date | string
    periodeFin?: DateTimeNullableWithAggregatesFilter<"Experience"> | Date | string | null
    technicienId?: StringWithAggregatesFilter<"Experience"> | string
  }

  export type CategorieInterventionWhereInput = {
    AND?: CategorieInterventionWhereInput | CategorieInterventionWhereInput[]
    OR?: CategorieInterventionWhereInput[]
    NOT?: CategorieInterventionWhereInput | CategorieInterventionWhereInput[]
    id?: StringFilter<"CategorieIntervention"> | string
    description?: StringFilter<"CategorieIntervention"> | string
    demandes?: DemandeInterventionListRelationFilter
  }

  export type CategorieInterventionOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    demandes?: DemandeInterventionOrderByRelationAggregateInput
  }

  export type CategorieInterventionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CategorieInterventionWhereInput | CategorieInterventionWhereInput[]
    OR?: CategorieInterventionWhereInput[]
    NOT?: CategorieInterventionWhereInput | CategorieInterventionWhereInput[]
    description?: StringFilter<"CategorieIntervention"> | string
    demandes?: DemandeInterventionListRelationFilter
  }, "id">

  export type CategorieInterventionOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    _count?: CategorieInterventionCountOrderByAggregateInput
    _max?: CategorieInterventionMaxOrderByAggregateInput
    _min?: CategorieInterventionMinOrderByAggregateInput
  }

  export type CategorieInterventionScalarWhereWithAggregatesInput = {
    AND?: CategorieInterventionScalarWhereWithAggregatesInput | CategorieInterventionScalarWhereWithAggregatesInput[]
    OR?: CategorieInterventionScalarWhereWithAggregatesInput[]
    NOT?: CategorieInterventionScalarWhereWithAggregatesInput | CategorieInterventionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CategorieIntervention"> | string
    description?: StringWithAggregatesFilter<"CategorieIntervention"> | string
  }

  export type DemandeInterventionWhereInput = {
    AND?: DemandeInterventionWhereInput | DemandeInterventionWhereInput[]
    OR?: DemandeInterventionWhereInput[]
    NOT?: DemandeInterventionWhereInput | DemandeInterventionWhereInput[]
    id?: StringFilter<"DemandeIntervention"> | string
    description?: StringFilter<"DemandeIntervention"> | string
    date?: DateTimeFilter<"DemandeIntervention"> | Date | string
    statut?: EnumStatutDemandeFilter<"DemandeIntervention"> | $Enums.StatutDemande
    particulierId?: StringFilter<"DemandeIntervention"> | string
    technicienId?: StringNullableFilter<"DemandeIntervention"> | string | null
    categorieId?: StringFilter<"DemandeIntervention"> | string
    createdAt?: DateTimeFilter<"DemandeIntervention"> | Date | string
    particulier?: XOR<ParticulierScalarRelationFilter, ParticulierWhereInput>
    technicien?: XOR<TechnicienNullableScalarRelationFilter, TechnicienWhereInput> | null
    categorie?: XOR<CategorieInterventionScalarRelationFilter, CategorieInterventionWhereInput>
    candidatures?: CandidatureListRelationFilter
    signalements?: SignalementListRelationFilter
  }

  export type DemandeInterventionOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    date?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    technicienId?: SortOrderInput | SortOrder
    categorieId?: SortOrder
    createdAt?: SortOrder
    particulier?: ParticulierOrderByWithRelationInput
    technicien?: TechnicienOrderByWithRelationInput
    categorie?: CategorieInterventionOrderByWithRelationInput
    candidatures?: CandidatureOrderByRelationAggregateInput
    signalements?: SignalementOrderByRelationAggregateInput
  }

  export type DemandeInterventionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: DemandeInterventionWhereInput | DemandeInterventionWhereInput[]
    OR?: DemandeInterventionWhereInput[]
    NOT?: DemandeInterventionWhereInput | DemandeInterventionWhereInput[]
    description?: StringFilter<"DemandeIntervention"> | string
    date?: DateTimeFilter<"DemandeIntervention"> | Date | string
    statut?: EnumStatutDemandeFilter<"DemandeIntervention"> | $Enums.StatutDemande
    particulierId?: StringFilter<"DemandeIntervention"> | string
    technicienId?: StringNullableFilter<"DemandeIntervention"> | string | null
    categorieId?: StringFilter<"DemandeIntervention"> | string
    createdAt?: DateTimeFilter<"DemandeIntervention"> | Date | string
    particulier?: XOR<ParticulierScalarRelationFilter, ParticulierWhereInput>
    technicien?: XOR<TechnicienNullableScalarRelationFilter, TechnicienWhereInput> | null
    categorie?: XOR<CategorieInterventionScalarRelationFilter, CategorieInterventionWhereInput>
    candidatures?: CandidatureListRelationFilter
    signalements?: SignalementListRelationFilter
  }, "id">

  export type DemandeInterventionOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    date?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    technicienId?: SortOrderInput | SortOrder
    categorieId?: SortOrder
    createdAt?: SortOrder
    _count?: DemandeInterventionCountOrderByAggregateInput
    _max?: DemandeInterventionMaxOrderByAggregateInput
    _min?: DemandeInterventionMinOrderByAggregateInput
  }

  export type DemandeInterventionScalarWhereWithAggregatesInput = {
    AND?: DemandeInterventionScalarWhereWithAggregatesInput | DemandeInterventionScalarWhereWithAggregatesInput[]
    OR?: DemandeInterventionScalarWhereWithAggregatesInput[]
    NOT?: DemandeInterventionScalarWhereWithAggregatesInput | DemandeInterventionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"DemandeIntervention"> | string
    description?: StringWithAggregatesFilter<"DemandeIntervention"> | string
    date?: DateTimeWithAggregatesFilter<"DemandeIntervention"> | Date | string
    statut?: EnumStatutDemandeWithAggregatesFilter<"DemandeIntervention"> | $Enums.StatutDemande
    particulierId?: StringWithAggregatesFilter<"DemandeIntervention"> | string
    technicienId?: StringNullableWithAggregatesFilter<"DemandeIntervention"> | string | null
    categorieId?: StringWithAggregatesFilter<"DemandeIntervention"> | string
    createdAt?: DateTimeWithAggregatesFilter<"DemandeIntervention"> | Date | string
  }

  export type CandidatureWhereInput = {
    AND?: CandidatureWhereInput | CandidatureWhereInput[]
    OR?: CandidatureWhereInput[]
    NOT?: CandidatureWhereInput | CandidatureWhereInput[]
    id?: StringFilter<"Candidature"> | string
    dateC?: DateTimeFilter<"Candidature"> | Date | string
    statut?: EnumStatutCandidatureFilter<"Candidature"> | $Enums.StatutCandidature
    demandeId?: StringFilter<"Candidature"> | string
    technicienId?: StringFilter<"Candidature"> | string
    demande?: XOR<DemandeInterventionScalarRelationFilter, DemandeInterventionWhereInput>
    technicien?: XOR<TechnicienScalarRelationFilter, TechnicienWhereInput>
  }

  export type CandidatureOrderByWithRelationInput = {
    id?: SortOrder
    dateC?: SortOrder
    statut?: SortOrder
    demandeId?: SortOrder
    technicienId?: SortOrder
    demande?: DemandeInterventionOrderByWithRelationInput
    technicien?: TechnicienOrderByWithRelationInput
  }

  export type CandidatureWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CandidatureWhereInput | CandidatureWhereInput[]
    OR?: CandidatureWhereInput[]
    NOT?: CandidatureWhereInput | CandidatureWhereInput[]
    dateC?: DateTimeFilter<"Candidature"> | Date | string
    statut?: EnumStatutCandidatureFilter<"Candidature"> | $Enums.StatutCandidature
    demandeId?: StringFilter<"Candidature"> | string
    technicienId?: StringFilter<"Candidature"> | string
    demande?: XOR<DemandeInterventionScalarRelationFilter, DemandeInterventionWhereInput>
    technicien?: XOR<TechnicienScalarRelationFilter, TechnicienWhereInput>
  }, "id">

  export type CandidatureOrderByWithAggregationInput = {
    id?: SortOrder
    dateC?: SortOrder
    statut?: SortOrder
    demandeId?: SortOrder
    technicienId?: SortOrder
    _count?: CandidatureCountOrderByAggregateInput
    _max?: CandidatureMaxOrderByAggregateInput
    _min?: CandidatureMinOrderByAggregateInput
  }

  export type CandidatureScalarWhereWithAggregatesInput = {
    AND?: CandidatureScalarWhereWithAggregatesInput | CandidatureScalarWhereWithAggregatesInput[]
    OR?: CandidatureScalarWhereWithAggregatesInput[]
    NOT?: CandidatureScalarWhereWithAggregatesInput | CandidatureScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Candidature"> | string
    dateC?: DateTimeWithAggregatesFilter<"Candidature"> | Date | string
    statut?: EnumStatutCandidatureWithAggregatesFilter<"Candidature"> | $Enums.StatutCandidature
    demandeId?: StringWithAggregatesFilter<"Candidature"> | string
    technicienId?: StringWithAggregatesFilter<"Candidature"> | string
  }

  export type AvisWhereInput = {
    AND?: AvisWhereInput | AvisWhereInput[]
    OR?: AvisWhereInput[]
    NOT?: AvisWhereInput | AvisWhereInput[]
    id?: StringFilter<"Avis"> | string
    note?: IntFilter<"Avis"> | number
    commentaire?: StringFilter<"Avis"> | string
    date?: DateTimeFilter<"Avis"> | Date | string
    particulierId?: StringFilter<"Avis"> | string
    particulier?: XOR<ParticulierScalarRelationFilter, ParticulierWhereInput>
  }

  export type AvisOrderByWithRelationInput = {
    id?: SortOrder
    note?: SortOrder
    commentaire?: SortOrder
    date?: SortOrder
    particulierId?: SortOrder
    particulier?: ParticulierOrderByWithRelationInput
  }

  export type AvisWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AvisWhereInput | AvisWhereInput[]
    OR?: AvisWhereInput[]
    NOT?: AvisWhereInput | AvisWhereInput[]
    note?: IntFilter<"Avis"> | number
    commentaire?: StringFilter<"Avis"> | string
    date?: DateTimeFilter<"Avis"> | Date | string
    particulierId?: StringFilter<"Avis"> | string
    particulier?: XOR<ParticulierScalarRelationFilter, ParticulierWhereInput>
  }, "id">

  export type AvisOrderByWithAggregationInput = {
    id?: SortOrder
    note?: SortOrder
    commentaire?: SortOrder
    date?: SortOrder
    particulierId?: SortOrder
    _count?: AvisCountOrderByAggregateInput
    _avg?: AvisAvgOrderByAggregateInput
    _max?: AvisMaxOrderByAggregateInput
    _min?: AvisMinOrderByAggregateInput
    _sum?: AvisSumOrderByAggregateInput
  }

  export type AvisScalarWhereWithAggregatesInput = {
    AND?: AvisScalarWhereWithAggregatesInput | AvisScalarWhereWithAggregatesInput[]
    OR?: AvisScalarWhereWithAggregatesInput[]
    NOT?: AvisScalarWhereWithAggregatesInput | AvisScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Avis"> | string
    note?: IntWithAggregatesFilter<"Avis"> | number
    commentaire?: StringWithAggregatesFilter<"Avis"> | string
    date?: DateTimeWithAggregatesFilter<"Avis"> | Date | string
    particulierId?: StringWithAggregatesFilter<"Avis"> | string
  }

  export type SignalementWhereInput = {
    AND?: SignalementWhereInput | SignalementWhereInput[]
    OR?: SignalementWhereInput[]
    NOT?: SignalementWhereInput | SignalementWhereInput[]
    id?: StringFilter<"Signalement"> | string
    motif?: StringFilter<"Signalement"> | string
    description?: StringFilter<"Signalement"> | string
    statut?: EnumStatutSignalementFilter<"Signalement"> | $Enums.StatutSignalement
    particulierId?: StringFilter<"Signalement"> | string
    demandeId?: StringFilter<"Signalement"> | string
    createdAt?: DateTimeFilter<"Signalement"> | Date | string
    particulier?: XOR<ParticulierScalarRelationFilter, ParticulierWhereInput>
    demande?: XOR<DemandeInterventionScalarRelationFilter, DemandeInterventionWhereInput>
  }

  export type SignalementOrderByWithRelationInput = {
    id?: SortOrder
    motif?: SortOrder
    description?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    demandeId?: SortOrder
    createdAt?: SortOrder
    particulier?: ParticulierOrderByWithRelationInput
    demande?: DemandeInterventionOrderByWithRelationInput
  }

  export type SignalementWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SignalementWhereInput | SignalementWhereInput[]
    OR?: SignalementWhereInput[]
    NOT?: SignalementWhereInput | SignalementWhereInput[]
    motif?: StringFilter<"Signalement"> | string
    description?: StringFilter<"Signalement"> | string
    statut?: EnumStatutSignalementFilter<"Signalement"> | $Enums.StatutSignalement
    particulierId?: StringFilter<"Signalement"> | string
    demandeId?: StringFilter<"Signalement"> | string
    createdAt?: DateTimeFilter<"Signalement"> | Date | string
    particulier?: XOR<ParticulierScalarRelationFilter, ParticulierWhereInput>
    demande?: XOR<DemandeInterventionScalarRelationFilter, DemandeInterventionWhereInput>
  }, "id">

  export type SignalementOrderByWithAggregationInput = {
    id?: SortOrder
    motif?: SortOrder
    description?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    demandeId?: SortOrder
    createdAt?: SortOrder
    _count?: SignalementCountOrderByAggregateInput
    _max?: SignalementMaxOrderByAggregateInput
    _min?: SignalementMinOrderByAggregateInput
  }

  export type SignalementScalarWhereWithAggregatesInput = {
    AND?: SignalementScalarWhereWithAggregatesInput | SignalementScalarWhereWithAggregatesInput[]
    OR?: SignalementScalarWhereWithAggregatesInput[]
    NOT?: SignalementScalarWhereWithAggregatesInput | SignalementScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Signalement"> | string
    motif?: StringWithAggregatesFilter<"Signalement"> | string
    description?: StringWithAggregatesFilter<"Signalement"> | string
    statut?: EnumStatutSignalementWithAggregatesFilter<"Signalement"> | $Enums.StatutSignalement
    particulierId?: StringWithAggregatesFilter<"Signalement"> | string
    demandeId?: StringWithAggregatesFilter<"Signalement"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Signalement"> | Date | string
  }

  export type SupportWhereInput = {
    AND?: SupportWhereInput | SupportWhereInput[]
    OR?: SupportWhereInput[]
    NOT?: SupportWhereInput | SupportWhereInput[]
    id?: StringFilter<"Support"> | string
    message?: StringFilter<"Support"> | string
    statut?: EnumStatutSupportFilter<"Support"> | $Enums.StatutSupport
    dateCreation?: DateTimeFilter<"Support"> | Date | string
    dateReponse?: DateTimeNullableFilter<"Support"> | Date | string | null
    utilisateurId?: StringFilter<"Support"> | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type SupportOrderByWithRelationInput = {
    id?: SortOrder
    message?: SortOrder
    statut?: SortOrder
    dateCreation?: SortOrder
    dateReponse?: SortOrderInput | SortOrder
    utilisateurId?: SortOrder
    utilisateur?: UtilisateurOrderByWithRelationInput
  }

  export type SupportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SupportWhereInput | SupportWhereInput[]
    OR?: SupportWhereInput[]
    NOT?: SupportWhereInput | SupportWhereInput[]
    message?: StringFilter<"Support"> | string
    statut?: EnumStatutSupportFilter<"Support"> | $Enums.StatutSupport
    dateCreation?: DateTimeFilter<"Support"> | Date | string
    dateReponse?: DateTimeNullableFilter<"Support"> | Date | string | null
    utilisateurId?: StringFilter<"Support"> | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "id">

  export type SupportOrderByWithAggregationInput = {
    id?: SortOrder
    message?: SortOrder
    statut?: SortOrder
    dateCreation?: SortOrder
    dateReponse?: SortOrderInput | SortOrder
    utilisateurId?: SortOrder
    _count?: SupportCountOrderByAggregateInput
    _max?: SupportMaxOrderByAggregateInput
    _min?: SupportMinOrderByAggregateInput
  }

  export type SupportScalarWhereWithAggregatesInput = {
    AND?: SupportScalarWhereWithAggregatesInput | SupportScalarWhereWithAggregatesInput[]
    OR?: SupportScalarWhereWithAggregatesInput[]
    NOT?: SupportScalarWhereWithAggregatesInput | SupportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Support"> | string
    message?: StringWithAggregatesFilter<"Support"> | string
    statut?: EnumStatutSupportWithAggregatesFilter<"Support"> | $Enums.StatutSupport
    dateCreation?: DateTimeWithAggregatesFilter<"Support"> | Date | string
    dateReponse?: DateTimeNullableWithAggregatesFilter<"Support"> | Date | string | null
    utilisateurId?: StringWithAggregatesFilter<"Support"> | string
  }

  export type AdministrateurWhereInput = {
    AND?: AdministrateurWhereInput | AdministrateurWhereInput[]
    OR?: AdministrateurWhereInput[]
    NOT?: AdministrateurWhereInput | AdministrateurWhereInput[]
    id?: StringFilter<"Administrateur"> | string
    coordonnees?: StringNullableFilter<"Administrateur"> | string | null
    utilisateurId?: StringFilter<"Administrateur"> | string
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }

  export type AdministrateurOrderByWithRelationInput = {
    id?: SortOrder
    coordonnees?: SortOrderInput | SortOrder
    utilisateurId?: SortOrder
    utilisateur?: UtilisateurOrderByWithRelationInput
  }

  export type AdministrateurWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    utilisateurId?: string
    AND?: AdministrateurWhereInput | AdministrateurWhereInput[]
    OR?: AdministrateurWhereInput[]
    NOT?: AdministrateurWhereInput | AdministrateurWhereInput[]
    coordonnees?: StringNullableFilter<"Administrateur"> | string | null
    utilisateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>
  }, "id" | "utilisateurId">

  export type AdministrateurOrderByWithAggregationInput = {
    id?: SortOrder
    coordonnees?: SortOrderInput | SortOrder
    utilisateurId?: SortOrder
    _count?: AdministrateurCountOrderByAggregateInput
    _max?: AdministrateurMaxOrderByAggregateInput
    _min?: AdministrateurMinOrderByAggregateInput
  }

  export type AdministrateurScalarWhereWithAggregatesInput = {
    AND?: AdministrateurScalarWhereWithAggregatesInput | AdministrateurScalarWhereWithAggregatesInput[]
    OR?: AdministrateurScalarWhereWithAggregatesInput[]
    NOT?: AdministrateurScalarWhereWithAggregatesInput | AdministrateurScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Administrateur"> | string
    coordonnees?: StringNullableWithAggregatesFilter<"Administrateur"> | string | null
    utilisateurId?: StringWithAggregatesFilter<"Administrateur"> | string
  }

  export type UserCreateInput = {
    id?: string
    email: string
    password: string
    firstName?: string | null
    lastName?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    activationTokens?: ActivationTokenCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    email: string
    password: string
    firstName?: string | null
    lastName?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    activationTokens?: ActivationTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    activationTokens?: ActivationTokenUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    activationTokens?: ActivationTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    email: string
    password: string
    firstName?: string | null
    lastName?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivationTokenCreateInput = {
    id?: string
    token: string
    used?: boolean
    expiresAt: Date | string
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutActivationTokensInput
  }

  export type ActivationTokenUncheckedCreateInput = {
    id?: string
    token: string
    userId: string
    used?: boolean
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type ActivationTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    used?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutActivationTokensNestedInput
  }

  export type ActivationTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    used?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivationTokenCreateManyInput = {
    id?: string
    token: string
    userId: string
    used?: boolean
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type ActivationTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    used?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivationTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    used?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UtilisateurCreateInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierCreateNestedOneWithoutUtilisateurInput
    technicien?: TechnicienCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurCreateNestedOneWithoutUtilisateurInput
    supports?: SupportCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierUncheckedCreateNestedOneWithoutUtilisateurInput
    technicien?: TechnicienUncheckedCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurUncheckedCreateNestedOneWithoutUtilisateurInput
    supports?: SupportUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneWithoutUtilisateurNestedInput
    technicien?: TechnicienUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUncheckedUpdateOneWithoutUtilisateurNestedInput
    technicien?: TechnicienUncheckedUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUncheckedUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurCreateManyInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UtilisateurUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UtilisateurUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ParticulierCreateInput = {
    id?: string
    utilisateur: UtilisateurCreateNestedOneWithoutParticulierInput
    demandes?: DemandeInterventionCreateNestedManyWithoutParticulierInput
    avis?: AvisCreateNestedManyWithoutParticulierInput
    signalements?: SignalementCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierUncheckedCreateInput = {
    id?: string
    utilisateurId: string
    demandes?: DemandeInterventionUncheckedCreateNestedManyWithoutParticulierInput
    avis?: AvisUncheckedCreateNestedManyWithoutParticulierInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutParticulierNestedInput
    demandes?: DemandeInterventionUpdateManyWithoutParticulierNestedInput
    avis?: AvisUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUpdateManyWithoutParticulierNestedInput
  }

  export type ParticulierUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    demandes?: DemandeInterventionUncheckedUpdateManyWithoutParticulierNestedInput
    avis?: AvisUncheckedUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutParticulierNestedInput
  }

  export type ParticulierCreateManyInput = {
    id?: string
    utilisateurId: string
  }

  export type ParticulierUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
  }

  export type ParticulierUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type TechnicienCreateInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    createdAt?: Date | string
    utilisateur: UtilisateurCreateNestedOneWithoutTechnicienInput
    candidatures?: CandidatureCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienUncheckedCreateInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    utilisateurId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceUncheckedCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceUncheckedCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionUncheckedCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutTechnicienNestedInput
    candidatures?: CandidatureUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUncheckedUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUncheckedUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUncheckedUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienCreateManyInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    utilisateurId: string
    createdAt?: Date | string
  }

  export type TechnicienUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicienUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CompetenceCreateInput = {
    id?: string
    description: string
    niveau: string
    categorie: string
    techniciens?: TechnicienCreateNestedManyWithoutCompetencesInput
  }

  export type CompetenceUncheckedCreateInput = {
    id?: string
    description: string
    niveau: string
    categorie: string
    techniciens?: TechnicienUncheckedCreateNestedManyWithoutCompetencesInput
  }

  export type CompetenceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    niveau?: StringFieldUpdateOperationsInput | string
    categorie?: StringFieldUpdateOperationsInput | string
    techniciens?: TechnicienUpdateManyWithoutCompetencesNestedInput
  }

  export type CompetenceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    niveau?: StringFieldUpdateOperationsInput | string
    categorie?: StringFieldUpdateOperationsInput | string
    techniciens?: TechnicienUncheckedUpdateManyWithoutCompetencesNestedInput
  }

  export type CompetenceCreateManyInput = {
    id?: string
    description: string
    niveau: string
    categorie: string
  }

  export type CompetenceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    niveau?: StringFieldUpdateOperationsInput | string
    categorie?: StringFieldUpdateOperationsInput | string
  }

  export type CompetenceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    niveau?: StringFieldUpdateOperationsInput | string
    categorie?: StringFieldUpdateOperationsInput | string
  }

  export type ExperienceCreateInput = {
    id?: string
    nombreAnnees: number
    description: string
    periodeDebut: Date | string
    periodeFin?: Date | string | null
    technicien: TechnicienCreateNestedOneWithoutExperiencesInput
  }

  export type ExperienceUncheckedCreateInput = {
    id?: string
    nombreAnnees: number
    description: string
    periodeDebut: Date | string
    periodeFin?: Date | string | null
    technicienId: string
  }

  export type ExperienceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombreAnnees?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    periodeDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    periodeFin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    technicien?: TechnicienUpdateOneRequiredWithoutExperiencesNestedInput
  }

  export type ExperienceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombreAnnees?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    periodeDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    periodeFin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    technicienId?: StringFieldUpdateOperationsInput | string
  }

  export type ExperienceCreateManyInput = {
    id?: string
    nombreAnnees: number
    description: string
    periodeDebut: Date | string
    periodeFin?: Date | string | null
    technicienId: string
  }

  export type ExperienceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombreAnnees?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    periodeDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    periodeFin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ExperienceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombreAnnees?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    periodeDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    periodeFin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    technicienId?: StringFieldUpdateOperationsInput | string
  }

  export type CategorieInterventionCreateInput = {
    id?: string
    description: string
    demandes?: DemandeInterventionCreateNestedManyWithoutCategorieInput
  }

  export type CategorieInterventionUncheckedCreateInput = {
    id?: string
    description: string
    demandes?: DemandeInterventionUncheckedCreateNestedManyWithoutCategorieInput
  }

  export type CategorieInterventionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    demandes?: DemandeInterventionUpdateManyWithoutCategorieNestedInput
  }

  export type CategorieInterventionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    demandes?: DemandeInterventionUncheckedUpdateManyWithoutCategorieNestedInput
  }

  export type CategorieInterventionCreateManyInput = {
    id?: string
    description: string
  }

  export type CategorieInterventionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type CategorieInterventionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type DemandeInterventionCreateInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    createdAt?: Date | string
    particulier: ParticulierCreateNestedOneWithoutDemandesInput
    technicien?: TechnicienCreateNestedOneWithoutDemandesTraiteesInput
    categorie: CategorieInterventionCreateNestedOneWithoutDemandesInput
    candidatures?: CandidatureCreateNestedManyWithoutDemandeInput
    signalements?: SignalementCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionUncheckedCreateInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    technicienId?: string | null
    categorieId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutDemandeInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutDemandesNestedInput
    technicien?: TechnicienUpdateOneWithoutDemandesTraiteesNestedInput
    categorie?: CategorieInterventionUpdateOneRequiredWithoutDemandesNestedInput
    candidatures?: CandidatureUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionCreateManyInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    technicienId?: string | null
    categorieId: string
    createdAt?: Date | string
  }

  export type DemandeInterventionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemandeInterventionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidatureCreateInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    demande: DemandeInterventionCreateNestedOneWithoutCandidaturesInput
    technicien: TechnicienCreateNestedOneWithoutCandidaturesInput
  }

  export type CandidatureUncheckedCreateInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    demandeId: string
    technicienId: string
  }

  export type CandidatureUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    demande?: DemandeInterventionUpdateOneRequiredWithoutCandidaturesNestedInput
    technicien?: TechnicienUpdateOneRequiredWithoutCandidaturesNestedInput
  }

  export type CandidatureUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    demandeId?: StringFieldUpdateOperationsInput | string
    technicienId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidatureCreateManyInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    demandeId: string
    technicienId: string
  }

  export type CandidatureUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
  }

  export type CandidatureUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    demandeId?: StringFieldUpdateOperationsInput | string
    technicienId?: StringFieldUpdateOperationsInput | string
  }

  export type AvisCreateInput = {
    id?: string
    note: number
    commentaire: string
    date?: Date | string
    particulier: ParticulierCreateNestedOneWithoutAvisInput
  }

  export type AvisUncheckedCreateInput = {
    id?: string
    note: number
    commentaire: string
    date?: Date | string
    particulierId: string
  }

  export type AvisUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    note?: IntFieldUpdateOperationsInput | number
    commentaire?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutAvisNestedInput
  }

  export type AvisUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    note?: IntFieldUpdateOperationsInput | number
    commentaire?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    particulierId?: StringFieldUpdateOperationsInput | string
  }

  export type AvisCreateManyInput = {
    id?: string
    note: number
    commentaire: string
    date?: Date | string
    particulierId: string
  }

  export type AvisUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    note?: IntFieldUpdateOperationsInput | number
    commentaire?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AvisUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    note?: IntFieldUpdateOperationsInput | number
    commentaire?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    particulierId?: StringFieldUpdateOperationsInput | string
  }

  export type SignalementCreateInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    createdAt?: Date | string
    particulier: ParticulierCreateNestedOneWithoutSignalementsInput
    demande: DemandeInterventionCreateNestedOneWithoutSignalementsInput
  }

  export type SignalementUncheckedCreateInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    particulierId: string
    demandeId: string
    createdAt?: Date | string
  }

  export type SignalementUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutSignalementsNestedInput
    demande?: DemandeInterventionUpdateOneRequiredWithoutSignalementsNestedInput
  }

  export type SignalementUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    particulierId?: StringFieldUpdateOperationsInput | string
    demandeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignalementCreateManyInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    particulierId: string
    demandeId: string
    createdAt?: Date | string
  }

  export type SignalementUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignalementUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    particulierId?: StringFieldUpdateOperationsInput | string
    demandeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupportCreateInput = {
    id?: string
    message: string
    statut: $Enums.StatutSupport
    dateCreation?: Date | string
    dateReponse?: Date | string | null
    utilisateur: UtilisateurCreateNestedOneWithoutSupportsInput
  }

  export type SupportUncheckedCreateInput = {
    id?: string
    message: string
    statut: $Enums.StatutSupport
    dateCreation?: Date | string
    dateReponse?: Date | string | null
    utilisateurId: string
  }

  export type SupportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSupportFieldUpdateOperationsInput | $Enums.StatutSupport
    dateCreation?: DateTimeFieldUpdateOperationsInput | Date | string
    dateReponse?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateur?: UtilisateurUpdateOneRequiredWithoutSupportsNestedInput
  }

  export type SupportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSupportFieldUpdateOperationsInput | $Enums.StatutSupport
    dateCreation?: DateTimeFieldUpdateOperationsInput | Date | string
    dateReponse?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type SupportCreateManyInput = {
    id?: string
    message: string
    statut: $Enums.StatutSupport
    dateCreation?: Date | string
    dateReponse?: Date | string | null
    utilisateurId: string
  }

  export type SupportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSupportFieldUpdateOperationsInput | $Enums.StatutSupport
    dateCreation?: DateTimeFieldUpdateOperationsInput | Date | string
    dateReponse?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SupportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSupportFieldUpdateOperationsInput | $Enums.StatutSupport
    dateCreation?: DateTimeFieldUpdateOperationsInput | Date | string
    dateReponse?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type AdministrateurCreateInput = {
    id?: string
    coordonnees?: string | null
    utilisateur: UtilisateurCreateNestedOneWithoutAdministrateurInput
  }

  export type AdministrateurUncheckedCreateInput = {
    id?: string
    coordonnees?: string | null
    utilisateurId: string
  }

  export type AdministrateurUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    coordonnees?: NullableStringFieldUpdateOperationsInput | string | null
    utilisateur?: UtilisateurUpdateOneRequiredWithoutAdministrateurNestedInput
  }

  export type AdministrateurUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    coordonnees?: NullableStringFieldUpdateOperationsInput | string | null
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type AdministrateurCreateManyInput = {
    id?: string
    coordonnees?: string | null
    utilisateurId: string
  }

  export type AdministrateurUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    coordonnees?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AdministrateurUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    coordonnees?: NullableStringFieldUpdateOperationsInput | string | null
    utilisateurId?: StringFieldUpdateOperationsInput | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ActivationTokenListRelationFilter = {
    every?: ActivationTokenWhereInput
    some?: ActivationTokenWhereInput
    none?: ActivationTokenWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ActivationTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    email?: SortOrder
    password?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    isVerified?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type ActivationTokenCountOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    used?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ActivationTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    used?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type ActivationTokenMinOrderByAggregateInput = {
    id?: SortOrder
    token?: SortOrder
    userId?: SortOrder
    used?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type ParticulierNullableScalarRelationFilter = {
    is?: ParticulierWhereInput | null
    isNot?: ParticulierWhereInput | null
  }

  export type TechnicienNullableScalarRelationFilter = {
    is?: TechnicienWhereInput | null
    isNot?: TechnicienWhereInput | null
  }

  export type AdministrateurNullableScalarRelationFilter = {
    is?: AdministrateurWhereInput | null
    isNot?: AdministrateurWhereInput | null
  }

  export type SupportListRelationFilter = {
    every?: SupportWhereInput
    some?: SupportWhereInput
    none?: SupportWhereInput
  }

  export type SupportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UtilisateurCountOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    motDePasse?: SortOrder
    numTel?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UtilisateurMaxOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    motDePasse?: SortOrder
    numTel?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UtilisateurMinOrderByAggregateInput = {
    id?: SortOrder
    nom?: SortOrder
    email?: SortOrder
    motDePasse?: SortOrder
    numTel?: SortOrder
    role?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type UtilisateurScalarRelationFilter = {
    is?: UtilisateurWhereInput
    isNot?: UtilisateurWhereInput
  }

  export type DemandeInterventionListRelationFilter = {
    every?: DemandeInterventionWhereInput
    some?: DemandeInterventionWhereInput
    none?: DemandeInterventionWhereInput
  }

  export type AvisListRelationFilter = {
    every?: AvisWhereInput
    some?: AvisWhereInput
    none?: AvisWhereInput
  }

  export type SignalementListRelationFilter = {
    every?: SignalementWhereInput
    some?: SignalementWhereInput
    none?: SignalementWhereInput
  }

  export type DemandeInterventionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AvisOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SignalementOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ParticulierCountOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
  }

  export type ParticulierMaxOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
  }

  export type ParticulierMinOrderByAggregateInput = {
    id?: SortOrder
    utilisateurId?: SortOrder
  }

  export type FloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type CandidatureListRelationFilter = {
    every?: CandidatureWhereInput
    some?: CandidatureWhereInput
    none?: CandidatureWhereInput
  }

  export type CompetenceListRelationFilter = {
    every?: CompetenceWhereInput
    some?: CompetenceWhereInput
    none?: CompetenceWhereInput
  }

  export type ExperienceListRelationFilter = {
    every?: ExperienceWhereInput
    some?: ExperienceWhereInput
    none?: ExperienceWhereInput
  }

  export type CandidatureOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CompetenceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ExperienceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TechnicienCountOrderByAggregateInput = {
    id?: SortOrder
    tarifHoraire?: SortOrder
    disponibilite?: SortOrder
    adresse?: SortOrder
    photoProfil?: SortOrder
    statutTech?: SortOrder
    cniRecto?: SortOrder
    cniVerso?: SortOrder
    dateInscription?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
  }

  export type TechnicienAvgOrderByAggregateInput = {
    tarifHoraire?: SortOrder
  }

  export type TechnicienMaxOrderByAggregateInput = {
    id?: SortOrder
    tarifHoraire?: SortOrder
    disponibilite?: SortOrder
    adresse?: SortOrder
    photoProfil?: SortOrder
    statutTech?: SortOrder
    cniRecto?: SortOrder
    cniVerso?: SortOrder
    dateInscription?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
  }

  export type TechnicienMinOrderByAggregateInput = {
    id?: SortOrder
    tarifHoraire?: SortOrder
    disponibilite?: SortOrder
    adresse?: SortOrder
    photoProfil?: SortOrder
    statutTech?: SortOrder
    cniRecto?: SortOrder
    cniVerso?: SortOrder
    dateInscription?: SortOrder
    utilisateurId?: SortOrder
    createdAt?: SortOrder
  }

  export type TechnicienSumOrderByAggregateInput = {
    tarifHoraire?: SortOrder
  }

  export type FloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type TechnicienListRelationFilter = {
    every?: TechnicienWhereInput
    some?: TechnicienWhereInput
    none?: TechnicienWhereInput
  }

  export type TechnicienOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CompetenceCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    niveau?: SortOrder
    categorie?: SortOrder
  }

  export type CompetenceMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    niveau?: SortOrder
    categorie?: SortOrder
  }

  export type CompetenceMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    niveau?: SortOrder
    categorie?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type TechnicienScalarRelationFilter = {
    is?: TechnicienWhereInput
    isNot?: TechnicienWhereInput
  }

  export type ExperienceCountOrderByAggregateInput = {
    id?: SortOrder
    nombreAnnees?: SortOrder
    description?: SortOrder
    periodeDebut?: SortOrder
    periodeFin?: SortOrder
    technicienId?: SortOrder
  }

  export type ExperienceAvgOrderByAggregateInput = {
    nombreAnnees?: SortOrder
  }

  export type ExperienceMaxOrderByAggregateInput = {
    id?: SortOrder
    nombreAnnees?: SortOrder
    description?: SortOrder
    periodeDebut?: SortOrder
    periodeFin?: SortOrder
    technicienId?: SortOrder
  }

  export type ExperienceMinOrderByAggregateInput = {
    id?: SortOrder
    nombreAnnees?: SortOrder
    description?: SortOrder
    periodeDebut?: SortOrder
    periodeFin?: SortOrder
    technicienId?: SortOrder
  }

  export type ExperienceSumOrderByAggregateInput = {
    nombreAnnees?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type CategorieInterventionCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
  }

  export type CategorieInterventionMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
  }

  export type CategorieInterventionMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
  }

  export type EnumStatutDemandeFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutDemande | EnumStatutDemandeFieldRefInput<$PrismaModel>
    in?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutDemandeFilter<$PrismaModel> | $Enums.StatutDemande
  }

  export type ParticulierScalarRelationFilter = {
    is?: ParticulierWhereInput
    isNot?: ParticulierWhereInput
  }

  export type CategorieInterventionScalarRelationFilter = {
    is?: CategorieInterventionWhereInput
    isNot?: CategorieInterventionWhereInput
  }

  export type DemandeInterventionCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    date?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    technicienId?: SortOrder
    categorieId?: SortOrder
    createdAt?: SortOrder
  }

  export type DemandeInterventionMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    date?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    technicienId?: SortOrder
    categorieId?: SortOrder
    createdAt?: SortOrder
  }

  export type DemandeInterventionMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    date?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    technicienId?: SortOrder
    categorieId?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumStatutDemandeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutDemande | EnumStatutDemandeFieldRefInput<$PrismaModel>
    in?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutDemandeWithAggregatesFilter<$PrismaModel> | $Enums.StatutDemande
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutDemandeFilter<$PrismaModel>
    _max?: NestedEnumStatutDemandeFilter<$PrismaModel>
  }

  export type EnumStatutCandidatureFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCandidature | EnumStatutCandidatureFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCandidatureFilter<$PrismaModel> | $Enums.StatutCandidature
  }

  export type DemandeInterventionScalarRelationFilter = {
    is?: DemandeInterventionWhereInput
    isNot?: DemandeInterventionWhereInput
  }

  export type CandidatureCountOrderByAggregateInput = {
    id?: SortOrder
    dateC?: SortOrder
    statut?: SortOrder
    demandeId?: SortOrder
    technicienId?: SortOrder
  }

  export type CandidatureMaxOrderByAggregateInput = {
    id?: SortOrder
    dateC?: SortOrder
    statut?: SortOrder
    demandeId?: SortOrder
    technicienId?: SortOrder
  }

  export type CandidatureMinOrderByAggregateInput = {
    id?: SortOrder
    dateC?: SortOrder
    statut?: SortOrder
    demandeId?: SortOrder
    technicienId?: SortOrder
  }

  export type EnumStatutCandidatureWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCandidature | EnumStatutCandidatureFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCandidatureWithAggregatesFilter<$PrismaModel> | $Enums.StatutCandidature
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutCandidatureFilter<$PrismaModel>
    _max?: NestedEnumStatutCandidatureFilter<$PrismaModel>
  }

  export type AvisCountOrderByAggregateInput = {
    id?: SortOrder
    note?: SortOrder
    commentaire?: SortOrder
    date?: SortOrder
    particulierId?: SortOrder
  }

  export type AvisAvgOrderByAggregateInput = {
    note?: SortOrder
  }

  export type AvisMaxOrderByAggregateInput = {
    id?: SortOrder
    note?: SortOrder
    commentaire?: SortOrder
    date?: SortOrder
    particulierId?: SortOrder
  }

  export type AvisMinOrderByAggregateInput = {
    id?: SortOrder
    note?: SortOrder
    commentaire?: SortOrder
    date?: SortOrder
    particulierId?: SortOrder
  }

  export type AvisSumOrderByAggregateInput = {
    note?: SortOrder
  }

  export type EnumStatutSignalementFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSignalement | EnumStatutSignalementFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSignalementFilter<$PrismaModel> | $Enums.StatutSignalement
  }

  export type SignalementCountOrderByAggregateInput = {
    id?: SortOrder
    motif?: SortOrder
    description?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    demandeId?: SortOrder
    createdAt?: SortOrder
  }

  export type SignalementMaxOrderByAggregateInput = {
    id?: SortOrder
    motif?: SortOrder
    description?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    demandeId?: SortOrder
    createdAt?: SortOrder
  }

  export type SignalementMinOrderByAggregateInput = {
    id?: SortOrder
    motif?: SortOrder
    description?: SortOrder
    statut?: SortOrder
    particulierId?: SortOrder
    demandeId?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumStatutSignalementWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSignalement | EnumStatutSignalementFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSignalementWithAggregatesFilter<$PrismaModel> | $Enums.StatutSignalement
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutSignalementFilter<$PrismaModel>
    _max?: NestedEnumStatutSignalementFilter<$PrismaModel>
  }

  export type EnumStatutSupportFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSupport | EnumStatutSupportFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSupportFilter<$PrismaModel> | $Enums.StatutSupport
  }

  export type SupportCountOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    statut?: SortOrder
    dateCreation?: SortOrder
    dateReponse?: SortOrder
    utilisateurId?: SortOrder
  }

  export type SupportMaxOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    statut?: SortOrder
    dateCreation?: SortOrder
    dateReponse?: SortOrder
    utilisateurId?: SortOrder
  }

  export type SupportMinOrderByAggregateInput = {
    id?: SortOrder
    message?: SortOrder
    statut?: SortOrder
    dateCreation?: SortOrder
    dateReponse?: SortOrder
    utilisateurId?: SortOrder
  }

  export type EnumStatutSupportWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSupport | EnumStatutSupportFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSupportWithAggregatesFilter<$PrismaModel> | $Enums.StatutSupport
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutSupportFilter<$PrismaModel>
    _max?: NestedEnumStatutSupportFilter<$PrismaModel>
  }

  export type AdministrateurCountOrderByAggregateInput = {
    id?: SortOrder
    coordonnees?: SortOrder
    utilisateurId?: SortOrder
  }

  export type AdministrateurMaxOrderByAggregateInput = {
    id?: SortOrder
    coordonnees?: SortOrder
    utilisateurId?: SortOrder
  }

  export type AdministrateurMinOrderByAggregateInput = {
    id?: SortOrder
    coordonnees?: SortOrder
    utilisateurId?: SortOrder
  }

  export type ActivationTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<ActivationTokenCreateWithoutUserInput, ActivationTokenUncheckedCreateWithoutUserInput> | ActivationTokenCreateWithoutUserInput[] | ActivationTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivationTokenCreateOrConnectWithoutUserInput | ActivationTokenCreateOrConnectWithoutUserInput[]
    createMany?: ActivationTokenCreateManyUserInputEnvelope
    connect?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
  }

  export type ActivationTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<ActivationTokenCreateWithoutUserInput, ActivationTokenUncheckedCreateWithoutUserInput> | ActivationTokenCreateWithoutUserInput[] | ActivationTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivationTokenCreateOrConnectWithoutUserInput | ActivationTokenCreateOrConnectWithoutUserInput[]
    createMany?: ActivationTokenCreateManyUserInputEnvelope
    connect?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ActivationTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<ActivationTokenCreateWithoutUserInput, ActivationTokenUncheckedCreateWithoutUserInput> | ActivationTokenCreateWithoutUserInput[] | ActivationTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivationTokenCreateOrConnectWithoutUserInput | ActivationTokenCreateOrConnectWithoutUserInput[]
    upsert?: ActivationTokenUpsertWithWhereUniqueWithoutUserInput | ActivationTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ActivationTokenCreateManyUserInputEnvelope
    set?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    disconnect?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    delete?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    connect?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    update?: ActivationTokenUpdateWithWhereUniqueWithoutUserInput | ActivationTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ActivationTokenUpdateManyWithWhereWithoutUserInput | ActivationTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ActivationTokenScalarWhereInput | ActivationTokenScalarWhereInput[]
  }

  export type ActivationTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<ActivationTokenCreateWithoutUserInput, ActivationTokenUncheckedCreateWithoutUserInput> | ActivationTokenCreateWithoutUserInput[] | ActivationTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: ActivationTokenCreateOrConnectWithoutUserInput | ActivationTokenCreateOrConnectWithoutUserInput[]
    upsert?: ActivationTokenUpsertWithWhereUniqueWithoutUserInput | ActivationTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: ActivationTokenCreateManyUserInputEnvelope
    set?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    disconnect?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    delete?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    connect?: ActivationTokenWhereUniqueInput | ActivationTokenWhereUniqueInput[]
    update?: ActivationTokenUpdateWithWhereUniqueWithoutUserInput | ActivationTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: ActivationTokenUpdateManyWithWhereWithoutUserInput | ActivationTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: ActivationTokenScalarWhereInput | ActivationTokenScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutActivationTokensInput = {
    create?: XOR<UserCreateWithoutActivationTokensInput, UserUncheckedCreateWithoutActivationTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutActivationTokensInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutActivationTokensNestedInput = {
    create?: XOR<UserCreateWithoutActivationTokensInput, UserUncheckedCreateWithoutActivationTokensInput>
    connectOrCreate?: UserCreateOrConnectWithoutActivationTokensInput
    upsert?: UserUpsertWithoutActivationTokensInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutActivationTokensInput, UserUpdateWithoutActivationTokensInput>, UserUncheckedUpdateWithoutActivationTokensInput>
  }

  export type ParticulierCreateNestedOneWithoutUtilisateurInput = {
    create?: XOR<ParticulierCreateWithoutUtilisateurInput, ParticulierUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutUtilisateurInput
    connect?: ParticulierWhereUniqueInput
  }

  export type TechnicienCreateNestedOneWithoutUtilisateurInput = {
    create?: XOR<TechnicienCreateWithoutUtilisateurInput, TechnicienUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutUtilisateurInput
    connect?: TechnicienWhereUniqueInput
  }

  export type AdministrateurCreateNestedOneWithoutUtilisateurInput = {
    create?: XOR<AdministrateurCreateWithoutUtilisateurInput, AdministrateurUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: AdministrateurCreateOrConnectWithoutUtilisateurInput
    connect?: AdministrateurWhereUniqueInput
  }

  export type SupportCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<SupportCreateWithoutUtilisateurInput, SupportUncheckedCreateWithoutUtilisateurInput> | SupportCreateWithoutUtilisateurInput[] | SupportUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: SupportCreateOrConnectWithoutUtilisateurInput | SupportCreateOrConnectWithoutUtilisateurInput[]
    createMany?: SupportCreateManyUtilisateurInputEnvelope
    connect?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
  }

  export type ParticulierUncheckedCreateNestedOneWithoutUtilisateurInput = {
    create?: XOR<ParticulierCreateWithoutUtilisateurInput, ParticulierUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutUtilisateurInput
    connect?: ParticulierWhereUniqueInput
  }

  export type TechnicienUncheckedCreateNestedOneWithoutUtilisateurInput = {
    create?: XOR<TechnicienCreateWithoutUtilisateurInput, TechnicienUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutUtilisateurInput
    connect?: TechnicienWhereUniqueInput
  }

  export type AdministrateurUncheckedCreateNestedOneWithoutUtilisateurInput = {
    create?: XOR<AdministrateurCreateWithoutUtilisateurInput, AdministrateurUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: AdministrateurCreateOrConnectWithoutUtilisateurInput
    connect?: AdministrateurWhereUniqueInput
  }

  export type SupportUncheckedCreateNestedManyWithoutUtilisateurInput = {
    create?: XOR<SupportCreateWithoutUtilisateurInput, SupportUncheckedCreateWithoutUtilisateurInput> | SupportCreateWithoutUtilisateurInput[] | SupportUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: SupportCreateOrConnectWithoutUtilisateurInput | SupportCreateOrConnectWithoutUtilisateurInput[]
    createMany?: SupportCreateManyUtilisateurInputEnvelope
    connect?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type ParticulierUpdateOneWithoutUtilisateurNestedInput = {
    create?: XOR<ParticulierCreateWithoutUtilisateurInput, ParticulierUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutUtilisateurInput
    upsert?: ParticulierUpsertWithoutUtilisateurInput
    disconnect?: ParticulierWhereInput | boolean
    delete?: ParticulierWhereInput | boolean
    connect?: ParticulierWhereUniqueInput
    update?: XOR<XOR<ParticulierUpdateToOneWithWhereWithoutUtilisateurInput, ParticulierUpdateWithoutUtilisateurInput>, ParticulierUncheckedUpdateWithoutUtilisateurInput>
  }

  export type TechnicienUpdateOneWithoutUtilisateurNestedInput = {
    create?: XOR<TechnicienCreateWithoutUtilisateurInput, TechnicienUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutUtilisateurInput
    upsert?: TechnicienUpsertWithoutUtilisateurInput
    disconnect?: TechnicienWhereInput | boolean
    delete?: TechnicienWhereInput | boolean
    connect?: TechnicienWhereUniqueInput
    update?: XOR<XOR<TechnicienUpdateToOneWithWhereWithoutUtilisateurInput, TechnicienUpdateWithoutUtilisateurInput>, TechnicienUncheckedUpdateWithoutUtilisateurInput>
  }

  export type AdministrateurUpdateOneWithoutUtilisateurNestedInput = {
    create?: XOR<AdministrateurCreateWithoutUtilisateurInput, AdministrateurUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: AdministrateurCreateOrConnectWithoutUtilisateurInput
    upsert?: AdministrateurUpsertWithoutUtilisateurInput
    disconnect?: AdministrateurWhereInput | boolean
    delete?: AdministrateurWhereInput | boolean
    connect?: AdministrateurWhereUniqueInput
    update?: XOR<XOR<AdministrateurUpdateToOneWithWhereWithoutUtilisateurInput, AdministrateurUpdateWithoutUtilisateurInput>, AdministrateurUncheckedUpdateWithoutUtilisateurInput>
  }

  export type SupportUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<SupportCreateWithoutUtilisateurInput, SupportUncheckedCreateWithoutUtilisateurInput> | SupportCreateWithoutUtilisateurInput[] | SupportUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: SupportCreateOrConnectWithoutUtilisateurInput | SupportCreateOrConnectWithoutUtilisateurInput[]
    upsert?: SupportUpsertWithWhereUniqueWithoutUtilisateurInput | SupportUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: SupportCreateManyUtilisateurInputEnvelope
    set?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    disconnect?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    delete?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    connect?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    update?: SupportUpdateWithWhereUniqueWithoutUtilisateurInput | SupportUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: SupportUpdateManyWithWhereWithoutUtilisateurInput | SupportUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: SupportScalarWhereInput | SupportScalarWhereInput[]
  }

  export type ParticulierUncheckedUpdateOneWithoutUtilisateurNestedInput = {
    create?: XOR<ParticulierCreateWithoutUtilisateurInput, ParticulierUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutUtilisateurInput
    upsert?: ParticulierUpsertWithoutUtilisateurInput
    disconnect?: ParticulierWhereInput | boolean
    delete?: ParticulierWhereInput | boolean
    connect?: ParticulierWhereUniqueInput
    update?: XOR<XOR<ParticulierUpdateToOneWithWhereWithoutUtilisateurInput, ParticulierUpdateWithoutUtilisateurInput>, ParticulierUncheckedUpdateWithoutUtilisateurInput>
  }

  export type TechnicienUncheckedUpdateOneWithoutUtilisateurNestedInput = {
    create?: XOR<TechnicienCreateWithoutUtilisateurInput, TechnicienUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutUtilisateurInput
    upsert?: TechnicienUpsertWithoutUtilisateurInput
    disconnect?: TechnicienWhereInput | boolean
    delete?: TechnicienWhereInput | boolean
    connect?: TechnicienWhereUniqueInput
    update?: XOR<XOR<TechnicienUpdateToOneWithWhereWithoutUtilisateurInput, TechnicienUpdateWithoutUtilisateurInput>, TechnicienUncheckedUpdateWithoutUtilisateurInput>
  }

  export type AdministrateurUncheckedUpdateOneWithoutUtilisateurNestedInput = {
    create?: XOR<AdministrateurCreateWithoutUtilisateurInput, AdministrateurUncheckedCreateWithoutUtilisateurInput>
    connectOrCreate?: AdministrateurCreateOrConnectWithoutUtilisateurInput
    upsert?: AdministrateurUpsertWithoutUtilisateurInput
    disconnect?: AdministrateurWhereInput | boolean
    delete?: AdministrateurWhereInput | boolean
    connect?: AdministrateurWhereUniqueInput
    update?: XOR<XOR<AdministrateurUpdateToOneWithWhereWithoutUtilisateurInput, AdministrateurUpdateWithoutUtilisateurInput>, AdministrateurUncheckedUpdateWithoutUtilisateurInput>
  }

  export type SupportUncheckedUpdateManyWithoutUtilisateurNestedInput = {
    create?: XOR<SupportCreateWithoutUtilisateurInput, SupportUncheckedCreateWithoutUtilisateurInput> | SupportCreateWithoutUtilisateurInput[] | SupportUncheckedCreateWithoutUtilisateurInput[]
    connectOrCreate?: SupportCreateOrConnectWithoutUtilisateurInput | SupportCreateOrConnectWithoutUtilisateurInput[]
    upsert?: SupportUpsertWithWhereUniqueWithoutUtilisateurInput | SupportUpsertWithWhereUniqueWithoutUtilisateurInput[]
    createMany?: SupportCreateManyUtilisateurInputEnvelope
    set?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    disconnect?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    delete?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    connect?: SupportWhereUniqueInput | SupportWhereUniqueInput[]
    update?: SupportUpdateWithWhereUniqueWithoutUtilisateurInput | SupportUpdateWithWhereUniqueWithoutUtilisateurInput[]
    updateMany?: SupportUpdateManyWithWhereWithoutUtilisateurInput | SupportUpdateManyWithWhereWithoutUtilisateurInput[]
    deleteMany?: SupportScalarWhereInput | SupportScalarWhereInput[]
  }

  export type UtilisateurCreateNestedOneWithoutParticulierInput = {
    create?: XOR<UtilisateurCreateWithoutParticulierInput, UtilisateurUncheckedCreateWithoutParticulierInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutParticulierInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type DemandeInterventionCreateNestedManyWithoutParticulierInput = {
    create?: XOR<DemandeInterventionCreateWithoutParticulierInput, DemandeInterventionUncheckedCreateWithoutParticulierInput> | DemandeInterventionCreateWithoutParticulierInput[] | DemandeInterventionUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutParticulierInput | DemandeInterventionCreateOrConnectWithoutParticulierInput[]
    createMany?: DemandeInterventionCreateManyParticulierInputEnvelope
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
  }

  export type AvisCreateNestedManyWithoutParticulierInput = {
    create?: XOR<AvisCreateWithoutParticulierInput, AvisUncheckedCreateWithoutParticulierInput> | AvisCreateWithoutParticulierInput[] | AvisUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: AvisCreateOrConnectWithoutParticulierInput | AvisCreateOrConnectWithoutParticulierInput[]
    createMany?: AvisCreateManyParticulierInputEnvelope
    connect?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
  }

  export type SignalementCreateNestedManyWithoutParticulierInput = {
    create?: XOR<SignalementCreateWithoutParticulierInput, SignalementUncheckedCreateWithoutParticulierInput> | SignalementCreateWithoutParticulierInput[] | SignalementUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutParticulierInput | SignalementCreateOrConnectWithoutParticulierInput[]
    createMany?: SignalementCreateManyParticulierInputEnvelope
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
  }

  export type DemandeInterventionUncheckedCreateNestedManyWithoutParticulierInput = {
    create?: XOR<DemandeInterventionCreateWithoutParticulierInput, DemandeInterventionUncheckedCreateWithoutParticulierInput> | DemandeInterventionCreateWithoutParticulierInput[] | DemandeInterventionUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutParticulierInput | DemandeInterventionCreateOrConnectWithoutParticulierInput[]
    createMany?: DemandeInterventionCreateManyParticulierInputEnvelope
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
  }

  export type AvisUncheckedCreateNestedManyWithoutParticulierInput = {
    create?: XOR<AvisCreateWithoutParticulierInput, AvisUncheckedCreateWithoutParticulierInput> | AvisCreateWithoutParticulierInput[] | AvisUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: AvisCreateOrConnectWithoutParticulierInput | AvisCreateOrConnectWithoutParticulierInput[]
    createMany?: AvisCreateManyParticulierInputEnvelope
    connect?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
  }

  export type SignalementUncheckedCreateNestedManyWithoutParticulierInput = {
    create?: XOR<SignalementCreateWithoutParticulierInput, SignalementUncheckedCreateWithoutParticulierInput> | SignalementCreateWithoutParticulierInput[] | SignalementUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutParticulierInput | SignalementCreateOrConnectWithoutParticulierInput[]
    createMany?: SignalementCreateManyParticulierInputEnvelope
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
  }

  export type UtilisateurUpdateOneRequiredWithoutParticulierNestedInput = {
    create?: XOR<UtilisateurCreateWithoutParticulierInput, UtilisateurUncheckedCreateWithoutParticulierInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutParticulierInput
    upsert?: UtilisateurUpsertWithoutParticulierInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutParticulierInput, UtilisateurUpdateWithoutParticulierInput>, UtilisateurUncheckedUpdateWithoutParticulierInput>
  }

  export type DemandeInterventionUpdateManyWithoutParticulierNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutParticulierInput, DemandeInterventionUncheckedCreateWithoutParticulierInput> | DemandeInterventionCreateWithoutParticulierInput[] | DemandeInterventionUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutParticulierInput | DemandeInterventionCreateOrConnectWithoutParticulierInput[]
    upsert?: DemandeInterventionUpsertWithWhereUniqueWithoutParticulierInput | DemandeInterventionUpsertWithWhereUniqueWithoutParticulierInput[]
    createMany?: DemandeInterventionCreateManyParticulierInputEnvelope
    set?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    disconnect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    delete?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    update?: DemandeInterventionUpdateWithWhereUniqueWithoutParticulierInput | DemandeInterventionUpdateWithWhereUniqueWithoutParticulierInput[]
    updateMany?: DemandeInterventionUpdateManyWithWhereWithoutParticulierInput | DemandeInterventionUpdateManyWithWhereWithoutParticulierInput[]
    deleteMany?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
  }

  export type AvisUpdateManyWithoutParticulierNestedInput = {
    create?: XOR<AvisCreateWithoutParticulierInput, AvisUncheckedCreateWithoutParticulierInput> | AvisCreateWithoutParticulierInput[] | AvisUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: AvisCreateOrConnectWithoutParticulierInput | AvisCreateOrConnectWithoutParticulierInput[]
    upsert?: AvisUpsertWithWhereUniqueWithoutParticulierInput | AvisUpsertWithWhereUniqueWithoutParticulierInput[]
    createMany?: AvisCreateManyParticulierInputEnvelope
    set?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    disconnect?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    delete?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    connect?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    update?: AvisUpdateWithWhereUniqueWithoutParticulierInput | AvisUpdateWithWhereUniqueWithoutParticulierInput[]
    updateMany?: AvisUpdateManyWithWhereWithoutParticulierInput | AvisUpdateManyWithWhereWithoutParticulierInput[]
    deleteMany?: AvisScalarWhereInput | AvisScalarWhereInput[]
  }

  export type SignalementUpdateManyWithoutParticulierNestedInput = {
    create?: XOR<SignalementCreateWithoutParticulierInput, SignalementUncheckedCreateWithoutParticulierInput> | SignalementCreateWithoutParticulierInput[] | SignalementUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutParticulierInput | SignalementCreateOrConnectWithoutParticulierInput[]
    upsert?: SignalementUpsertWithWhereUniqueWithoutParticulierInput | SignalementUpsertWithWhereUniqueWithoutParticulierInput[]
    createMany?: SignalementCreateManyParticulierInputEnvelope
    set?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    disconnect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    delete?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    update?: SignalementUpdateWithWhereUniqueWithoutParticulierInput | SignalementUpdateWithWhereUniqueWithoutParticulierInput[]
    updateMany?: SignalementUpdateManyWithWhereWithoutParticulierInput | SignalementUpdateManyWithWhereWithoutParticulierInput[]
    deleteMany?: SignalementScalarWhereInput | SignalementScalarWhereInput[]
  }

  export type DemandeInterventionUncheckedUpdateManyWithoutParticulierNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutParticulierInput, DemandeInterventionUncheckedCreateWithoutParticulierInput> | DemandeInterventionCreateWithoutParticulierInput[] | DemandeInterventionUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutParticulierInput | DemandeInterventionCreateOrConnectWithoutParticulierInput[]
    upsert?: DemandeInterventionUpsertWithWhereUniqueWithoutParticulierInput | DemandeInterventionUpsertWithWhereUniqueWithoutParticulierInput[]
    createMany?: DemandeInterventionCreateManyParticulierInputEnvelope
    set?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    disconnect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    delete?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    update?: DemandeInterventionUpdateWithWhereUniqueWithoutParticulierInput | DemandeInterventionUpdateWithWhereUniqueWithoutParticulierInput[]
    updateMany?: DemandeInterventionUpdateManyWithWhereWithoutParticulierInput | DemandeInterventionUpdateManyWithWhereWithoutParticulierInput[]
    deleteMany?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
  }

  export type AvisUncheckedUpdateManyWithoutParticulierNestedInput = {
    create?: XOR<AvisCreateWithoutParticulierInput, AvisUncheckedCreateWithoutParticulierInput> | AvisCreateWithoutParticulierInput[] | AvisUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: AvisCreateOrConnectWithoutParticulierInput | AvisCreateOrConnectWithoutParticulierInput[]
    upsert?: AvisUpsertWithWhereUniqueWithoutParticulierInput | AvisUpsertWithWhereUniqueWithoutParticulierInput[]
    createMany?: AvisCreateManyParticulierInputEnvelope
    set?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    disconnect?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    delete?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    connect?: AvisWhereUniqueInput | AvisWhereUniqueInput[]
    update?: AvisUpdateWithWhereUniqueWithoutParticulierInput | AvisUpdateWithWhereUniqueWithoutParticulierInput[]
    updateMany?: AvisUpdateManyWithWhereWithoutParticulierInput | AvisUpdateManyWithWhereWithoutParticulierInput[]
    deleteMany?: AvisScalarWhereInput | AvisScalarWhereInput[]
  }

  export type SignalementUncheckedUpdateManyWithoutParticulierNestedInput = {
    create?: XOR<SignalementCreateWithoutParticulierInput, SignalementUncheckedCreateWithoutParticulierInput> | SignalementCreateWithoutParticulierInput[] | SignalementUncheckedCreateWithoutParticulierInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutParticulierInput | SignalementCreateOrConnectWithoutParticulierInput[]
    upsert?: SignalementUpsertWithWhereUniqueWithoutParticulierInput | SignalementUpsertWithWhereUniqueWithoutParticulierInput[]
    createMany?: SignalementCreateManyParticulierInputEnvelope
    set?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    disconnect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    delete?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    update?: SignalementUpdateWithWhereUniqueWithoutParticulierInput | SignalementUpdateWithWhereUniqueWithoutParticulierInput[]
    updateMany?: SignalementUpdateManyWithWhereWithoutParticulierInput | SignalementUpdateManyWithWhereWithoutParticulierInput[]
    deleteMany?: SignalementScalarWhereInput | SignalementScalarWhereInput[]
  }

  export type UtilisateurCreateNestedOneWithoutTechnicienInput = {
    create?: XOR<UtilisateurCreateWithoutTechnicienInput, UtilisateurUncheckedCreateWithoutTechnicienInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutTechnicienInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type CandidatureCreateNestedManyWithoutTechnicienInput = {
    create?: XOR<CandidatureCreateWithoutTechnicienInput, CandidatureUncheckedCreateWithoutTechnicienInput> | CandidatureCreateWithoutTechnicienInput[] | CandidatureUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutTechnicienInput | CandidatureCreateOrConnectWithoutTechnicienInput[]
    createMany?: CandidatureCreateManyTechnicienInputEnvelope
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
  }

  export type CompetenceCreateNestedManyWithoutTechniciensInput = {
    create?: XOR<CompetenceCreateWithoutTechniciensInput, CompetenceUncheckedCreateWithoutTechniciensInput> | CompetenceCreateWithoutTechniciensInput[] | CompetenceUncheckedCreateWithoutTechniciensInput[]
    connectOrCreate?: CompetenceCreateOrConnectWithoutTechniciensInput | CompetenceCreateOrConnectWithoutTechniciensInput[]
    connect?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
  }

  export type ExperienceCreateNestedManyWithoutTechnicienInput = {
    create?: XOR<ExperienceCreateWithoutTechnicienInput, ExperienceUncheckedCreateWithoutTechnicienInput> | ExperienceCreateWithoutTechnicienInput[] | ExperienceUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: ExperienceCreateOrConnectWithoutTechnicienInput | ExperienceCreateOrConnectWithoutTechnicienInput[]
    createMany?: ExperienceCreateManyTechnicienInputEnvelope
    connect?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
  }

  export type DemandeInterventionCreateNestedManyWithoutTechnicienInput = {
    create?: XOR<DemandeInterventionCreateWithoutTechnicienInput, DemandeInterventionUncheckedCreateWithoutTechnicienInput> | DemandeInterventionCreateWithoutTechnicienInput[] | DemandeInterventionUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutTechnicienInput | DemandeInterventionCreateOrConnectWithoutTechnicienInput[]
    createMany?: DemandeInterventionCreateManyTechnicienInputEnvelope
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
  }

  export type CandidatureUncheckedCreateNestedManyWithoutTechnicienInput = {
    create?: XOR<CandidatureCreateWithoutTechnicienInput, CandidatureUncheckedCreateWithoutTechnicienInput> | CandidatureCreateWithoutTechnicienInput[] | CandidatureUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutTechnicienInput | CandidatureCreateOrConnectWithoutTechnicienInput[]
    createMany?: CandidatureCreateManyTechnicienInputEnvelope
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
  }

  export type CompetenceUncheckedCreateNestedManyWithoutTechniciensInput = {
    create?: XOR<CompetenceCreateWithoutTechniciensInput, CompetenceUncheckedCreateWithoutTechniciensInput> | CompetenceCreateWithoutTechniciensInput[] | CompetenceUncheckedCreateWithoutTechniciensInput[]
    connectOrCreate?: CompetenceCreateOrConnectWithoutTechniciensInput | CompetenceCreateOrConnectWithoutTechniciensInput[]
    connect?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
  }

  export type ExperienceUncheckedCreateNestedManyWithoutTechnicienInput = {
    create?: XOR<ExperienceCreateWithoutTechnicienInput, ExperienceUncheckedCreateWithoutTechnicienInput> | ExperienceCreateWithoutTechnicienInput[] | ExperienceUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: ExperienceCreateOrConnectWithoutTechnicienInput | ExperienceCreateOrConnectWithoutTechnicienInput[]
    createMany?: ExperienceCreateManyTechnicienInputEnvelope
    connect?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
  }

  export type DemandeInterventionUncheckedCreateNestedManyWithoutTechnicienInput = {
    create?: XOR<DemandeInterventionCreateWithoutTechnicienInput, DemandeInterventionUncheckedCreateWithoutTechnicienInput> | DemandeInterventionCreateWithoutTechnicienInput[] | DemandeInterventionUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutTechnicienInput | DemandeInterventionCreateOrConnectWithoutTechnicienInput[]
    createMany?: DemandeInterventionCreateManyTechnicienInputEnvelope
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
  }

  export type NullableFloatFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type UtilisateurUpdateOneRequiredWithoutTechnicienNestedInput = {
    create?: XOR<UtilisateurCreateWithoutTechnicienInput, UtilisateurUncheckedCreateWithoutTechnicienInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutTechnicienInput
    upsert?: UtilisateurUpsertWithoutTechnicienInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutTechnicienInput, UtilisateurUpdateWithoutTechnicienInput>, UtilisateurUncheckedUpdateWithoutTechnicienInput>
  }

  export type CandidatureUpdateManyWithoutTechnicienNestedInput = {
    create?: XOR<CandidatureCreateWithoutTechnicienInput, CandidatureUncheckedCreateWithoutTechnicienInput> | CandidatureCreateWithoutTechnicienInput[] | CandidatureUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutTechnicienInput | CandidatureCreateOrConnectWithoutTechnicienInput[]
    upsert?: CandidatureUpsertWithWhereUniqueWithoutTechnicienInput | CandidatureUpsertWithWhereUniqueWithoutTechnicienInput[]
    createMany?: CandidatureCreateManyTechnicienInputEnvelope
    set?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    disconnect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    delete?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    update?: CandidatureUpdateWithWhereUniqueWithoutTechnicienInput | CandidatureUpdateWithWhereUniqueWithoutTechnicienInput[]
    updateMany?: CandidatureUpdateManyWithWhereWithoutTechnicienInput | CandidatureUpdateManyWithWhereWithoutTechnicienInput[]
    deleteMany?: CandidatureScalarWhereInput | CandidatureScalarWhereInput[]
  }

  export type CompetenceUpdateManyWithoutTechniciensNestedInput = {
    create?: XOR<CompetenceCreateWithoutTechniciensInput, CompetenceUncheckedCreateWithoutTechniciensInput> | CompetenceCreateWithoutTechniciensInput[] | CompetenceUncheckedCreateWithoutTechniciensInput[]
    connectOrCreate?: CompetenceCreateOrConnectWithoutTechniciensInput | CompetenceCreateOrConnectWithoutTechniciensInput[]
    upsert?: CompetenceUpsertWithWhereUniqueWithoutTechniciensInput | CompetenceUpsertWithWhereUniqueWithoutTechniciensInput[]
    set?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    disconnect?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    delete?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    connect?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    update?: CompetenceUpdateWithWhereUniqueWithoutTechniciensInput | CompetenceUpdateWithWhereUniqueWithoutTechniciensInput[]
    updateMany?: CompetenceUpdateManyWithWhereWithoutTechniciensInput | CompetenceUpdateManyWithWhereWithoutTechniciensInput[]
    deleteMany?: CompetenceScalarWhereInput | CompetenceScalarWhereInput[]
  }

  export type ExperienceUpdateManyWithoutTechnicienNestedInput = {
    create?: XOR<ExperienceCreateWithoutTechnicienInput, ExperienceUncheckedCreateWithoutTechnicienInput> | ExperienceCreateWithoutTechnicienInput[] | ExperienceUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: ExperienceCreateOrConnectWithoutTechnicienInput | ExperienceCreateOrConnectWithoutTechnicienInput[]
    upsert?: ExperienceUpsertWithWhereUniqueWithoutTechnicienInput | ExperienceUpsertWithWhereUniqueWithoutTechnicienInput[]
    createMany?: ExperienceCreateManyTechnicienInputEnvelope
    set?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    disconnect?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    delete?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    connect?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    update?: ExperienceUpdateWithWhereUniqueWithoutTechnicienInput | ExperienceUpdateWithWhereUniqueWithoutTechnicienInput[]
    updateMany?: ExperienceUpdateManyWithWhereWithoutTechnicienInput | ExperienceUpdateManyWithWhereWithoutTechnicienInput[]
    deleteMany?: ExperienceScalarWhereInput | ExperienceScalarWhereInput[]
  }

  export type DemandeInterventionUpdateManyWithoutTechnicienNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutTechnicienInput, DemandeInterventionUncheckedCreateWithoutTechnicienInput> | DemandeInterventionCreateWithoutTechnicienInput[] | DemandeInterventionUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutTechnicienInput | DemandeInterventionCreateOrConnectWithoutTechnicienInput[]
    upsert?: DemandeInterventionUpsertWithWhereUniqueWithoutTechnicienInput | DemandeInterventionUpsertWithWhereUniqueWithoutTechnicienInput[]
    createMany?: DemandeInterventionCreateManyTechnicienInputEnvelope
    set?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    disconnect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    delete?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    update?: DemandeInterventionUpdateWithWhereUniqueWithoutTechnicienInput | DemandeInterventionUpdateWithWhereUniqueWithoutTechnicienInput[]
    updateMany?: DemandeInterventionUpdateManyWithWhereWithoutTechnicienInput | DemandeInterventionUpdateManyWithWhereWithoutTechnicienInput[]
    deleteMany?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
  }

  export type CandidatureUncheckedUpdateManyWithoutTechnicienNestedInput = {
    create?: XOR<CandidatureCreateWithoutTechnicienInput, CandidatureUncheckedCreateWithoutTechnicienInput> | CandidatureCreateWithoutTechnicienInput[] | CandidatureUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutTechnicienInput | CandidatureCreateOrConnectWithoutTechnicienInput[]
    upsert?: CandidatureUpsertWithWhereUniqueWithoutTechnicienInput | CandidatureUpsertWithWhereUniqueWithoutTechnicienInput[]
    createMany?: CandidatureCreateManyTechnicienInputEnvelope
    set?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    disconnect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    delete?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    update?: CandidatureUpdateWithWhereUniqueWithoutTechnicienInput | CandidatureUpdateWithWhereUniqueWithoutTechnicienInput[]
    updateMany?: CandidatureUpdateManyWithWhereWithoutTechnicienInput | CandidatureUpdateManyWithWhereWithoutTechnicienInput[]
    deleteMany?: CandidatureScalarWhereInput | CandidatureScalarWhereInput[]
  }

  export type CompetenceUncheckedUpdateManyWithoutTechniciensNestedInput = {
    create?: XOR<CompetenceCreateWithoutTechniciensInput, CompetenceUncheckedCreateWithoutTechniciensInput> | CompetenceCreateWithoutTechniciensInput[] | CompetenceUncheckedCreateWithoutTechniciensInput[]
    connectOrCreate?: CompetenceCreateOrConnectWithoutTechniciensInput | CompetenceCreateOrConnectWithoutTechniciensInput[]
    upsert?: CompetenceUpsertWithWhereUniqueWithoutTechniciensInput | CompetenceUpsertWithWhereUniqueWithoutTechniciensInput[]
    set?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    disconnect?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    delete?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    connect?: CompetenceWhereUniqueInput | CompetenceWhereUniqueInput[]
    update?: CompetenceUpdateWithWhereUniqueWithoutTechniciensInput | CompetenceUpdateWithWhereUniqueWithoutTechniciensInput[]
    updateMany?: CompetenceUpdateManyWithWhereWithoutTechniciensInput | CompetenceUpdateManyWithWhereWithoutTechniciensInput[]
    deleteMany?: CompetenceScalarWhereInput | CompetenceScalarWhereInput[]
  }

  export type ExperienceUncheckedUpdateManyWithoutTechnicienNestedInput = {
    create?: XOR<ExperienceCreateWithoutTechnicienInput, ExperienceUncheckedCreateWithoutTechnicienInput> | ExperienceCreateWithoutTechnicienInput[] | ExperienceUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: ExperienceCreateOrConnectWithoutTechnicienInput | ExperienceCreateOrConnectWithoutTechnicienInput[]
    upsert?: ExperienceUpsertWithWhereUniqueWithoutTechnicienInput | ExperienceUpsertWithWhereUniqueWithoutTechnicienInput[]
    createMany?: ExperienceCreateManyTechnicienInputEnvelope
    set?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    disconnect?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    delete?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    connect?: ExperienceWhereUniqueInput | ExperienceWhereUniqueInput[]
    update?: ExperienceUpdateWithWhereUniqueWithoutTechnicienInput | ExperienceUpdateWithWhereUniqueWithoutTechnicienInput[]
    updateMany?: ExperienceUpdateManyWithWhereWithoutTechnicienInput | ExperienceUpdateManyWithWhereWithoutTechnicienInput[]
    deleteMany?: ExperienceScalarWhereInput | ExperienceScalarWhereInput[]
  }

  export type DemandeInterventionUncheckedUpdateManyWithoutTechnicienNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutTechnicienInput, DemandeInterventionUncheckedCreateWithoutTechnicienInput> | DemandeInterventionCreateWithoutTechnicienInput[] | DemandeInterventionUncheckedCreateWithoutTechnicienInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutTechnicienInput | DemandeInterventionCreateOrConnectWithoutTechnicienInput[]
    upsert?: DemandeInterventionUpsertWithWhereUniqueWithoutTechnicienInput | DemandeInterventionUpsertWithWhereUniqueWithoutTechnicienInput[]
    createMany?: DemandeInterventionCreateManyTechnicienInputEnvelope
    set?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    disconnect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    delete?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    update?: DemandeInterventionUpdateWithWhereUniqueWithoutTechnicienInput | DemandeInterventionUpdateWithWhereUniqueWithoutTechnicienInput[]
    updateMany?: DemandeInterventionUpdateManyWithWhereWithoutTechnicienInput | DemandeInterventionUpdateManyWithWhereWithoutTechnicienInput[]
    deleteMany?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
  }

  export type TechnicienCreateNestedManyWithoutCompetencesInput = {
    create?: XOR<TechnicienCreateWithoutCompetencesInput, TechnicienUncheckedCreateWithoutCompetencesInput> | TechnicienCreateWithoutCompetencesInput[] | TechnicienUncheckedCreateWithoutCompetencesInput[]
    connectOrCreate?: TechnicienCreateOrConnectWithoutCompetencesInput | TechnicienCreateOrConnectWithoutCompetencesInput[]
    connect?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
  }

  export type TechnicienUncheckedCreateNestedManyWithoutCompetencesInput = {
    create?: XOR<TechnicienCreateWithoutCompetencesInput, TechnicienUncheckedCreateWithoutCompetencesInput> | TechnicienCreateWithoutCompetencesInput[] | TechnicienUncheckedCreateWithoutCompetencesInput[]
    connectOrCreate?: TechnicienCreateOrConnectWithoutCompetencesInput | TechnicienCreateOrConnectWithoutCompetencesInput[]
    connect?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
  }

  export type TechnicienUpdateManyWithoutCompetencesNestedInput = {
    create?: XOR<TechnicienCreateWithoutCompetencesInput, TechnicienUncheckedCreateWithoutCompetencesInput> | TechnicienCreateWithoutCompetencesInput[] | TechnicienUncheckedCreateWithoutCompetencesInput[]
    connectOrCreate?: TechnicienCreateOrConnectWithoutCompetencesInput | TechnicienCreateOrConnectWithoutCompetencesInput[]
    upsert?: TechnicienUpsertWithWhereUniqueWithoutCompetencesInput | TechnicienUpsertWithWhereUniqueWithoutCompetencesInput[]
    set?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    disconnect?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    delete?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    connect?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    update?: TechnicienUpdateWithWhereUniqueWithoutCompetencesInput | TechnicienUpdateWithWhereUniqueWithoutCompetencesInput[]
    updateMany?: TechnicienUpdateManyWithWhereWithoutCompetencesInput | TechnicienUpdateManyWithWhereWithoutCompetencesInput[]
    deleteMany?: TechnicienScalarWhereInput | TechnicienScalarWhereInput[]
  }

  export type TechnicienUncheckedUpdateManyWithoutCompetencesNestedInput = {
    create?: XOR<TechnicienCreateWithoutCompetencesInput, TechnicienUncheckedCreateWithoutCompetencesInput> | TechnicienCreateWithoutCompetencesInput[] | TechnicienUncheckedCreateWithoutCompetencesInput[]
    connectOrCreate?: TechnicienCreateOrConnectWithoutCompetencesInput | TechnicienCreateOrConnectWithoutCompetencesInput[]
    upsert?: TechnicienUpsertWithWhereUniqueWithoutCompetencesInput | TechnicienUpsertWithWhereUniqueWithoutCompetencesInput[]
    set?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    disconnect?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    delete?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    connect?: TechnicienWhereUniqueInput | TechnicienWhereUniqueInput[]
    update?: TechnicienUpdateWithWhereUniqueWithoutCompetencesInput | TechnicienUpdateWithWhereUniqueWithoutCompetencesInput[]
    updateMany?: TechnicienUpdateManyWithWhereWithoutCompetencesInput | TechnicienUpdateManyWithWhereWithoutCompetencesInput[]
    deleteMany?: TechnicienScalarWhereInput | TechnicienScalarWhereInput[]
  }

  export type TechnicienCreateNestedOneWithoutExperiencesInput = {
    create?: XOR<TechnicienCreateWithoutExperiencesInput, TechnicienUncheckedCreateWithoutExperiencesInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutExperiencesInput
    connect?: TechnicienWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type TechnicienUpdateOneRequiredWithoutExperiencesNestedInput = {
    create?: XOR<TechnicienCreateWithoutExperiencesInput, TechnicienUncheckedCreateWithoutExperiencesInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutExperiencesInput
    upsert?: TechnicienUpsertWithoutExperiencesInput
    connect?: TechnicienWhereUniqueInput
    update?: XOR<XOR<TechnicienUpdateToOneWithWhereWithoutExperiencesInput, TechnicienUpdateWithoutExperiencesInput>, TechnicienUncheckedUpdateWithoutExperiencesInput>
  }

  export type DemandeInterventionCreateNestedManyWithoutCategorieInput = {
    create?: XOR<DemandeInterventionCreateWithoutCategorieInput, DemandeInterventionUncheckedCreateWithoutCategorieInput> | DemandeInterventionCreateWithoutCategorieInput[] | DemandeInterventionUncheckedCreateWithoutCategorieInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutCategorieInput | DemandeInterventionCreateOrConnectWithoutCategorieInput[]
    createMany?: DemandeInterventionCreateManyCategorieInputEnvelope
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
  }

  export type DemandeInterventionUncheckedCreateNestedManyWithoutCategorieInput = {
    create?: XOR<DemandeInterventionCreateWithoutCategorieInput, DemandeInterventionUncheckedCreateWithoutCategorieInput> | DemandeInterventionCreateWithoutCategorieInput[] | DemandeInterventionUncheckedCreateWithoutCategorieInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutCategorieInput | DemandeInterventionCreateOrConnectWithoutCategorieInput[]
    createMany?: DemandeInterventionCreateManyCategorieInputEnvelope
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
  }

  export type DemandeInterventionUpdateManyWithoutCategorieNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutCategorieInput, DemandeInterventionUncheckedCreateWithoutCategorieInput> | DemandeInterventionCreateWithoutCategorieInput[] | DemandeInterventionUncheckedCreateWithoutCategorieInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutCategorieInput | DemandeInterventionCreateOrConnectWithoutCategorieInput[]
    upsert?: DemandeInterventionUpsertWithWhereUniqueWithoutCategorieInput | DemandeInterventionUpsertWithWhereUniqueWithoutCategorieInput[]
    createMany?: DemandeInterventionCreateManyCategorieInputEnvelope
    set?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    disconnect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    delete?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    update?: DemandeInterventionUpdateWithWhereUniqueWithoutCategorieInput | DemandeInterventionUpdateWithWhereUniqueWithoutCategorieInput[]
    updateMany?: DemandeInterventionUpdateManyWithWhereWithoutCategorieInput | DemandeInterventionUpdateManyWithWhereWithoutCategorieInput[]
    deleteMany?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
  }

  export type DemandeInterventionUncheckedUpdateManyWithoutCategorieNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutCategorieInput, DemandeInterventionUncheckedCreateWithoutCategorieInput> | DemandeInterventionCreateWithoutCategorieInput[] | DemandeInterventionUncheckedCreateWithoutCategorieInput[]
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutCategorieInput | DemandeInterventionCreateOrConnectWithoutCategorieInput[]
    upsert?: DemandeInterventionUpsertWithWhereUniqueWithoutCategorieInput | DemandeInterventionUpsertWithWhereUniqueWithoutCategorieInput[]
    createMany?: DemandeInterventionCreateManyCategorieInputEnvelope
    set?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    disconnect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    delete?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    connect?: DemandeInterventionWhereUniqueInput | DemandeInterventionWhereUniqueInput[]
    update?: DemandeInterventionUpdateWithWhereUniqueWithoutCategorieInput | DemandeInterventionUpdateWithWhereUniqueWithoutCategorieInput[]
    updateMany?: DemandeInterventionUpdateManyWithWhereWithoutCategorieInput | DemandeInterventionUpdateManyWithWhereWithoutCategorieInput[]
    deleteMany?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
  }

  export type ParticulierCreateNestedOneWithoutDemandesInput = {
    create?: XOR<ParticulierCreateWithoutDemandesInput, ParticulierUncheckedCreateWithoutDemandesInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutDemandesInput
    connect?: ParticulierWhereUniqueInput
  }

  export type TechnicienCreateNestedOneWithoutDemandesTraiteesInput = {
    create?: XOR<TechnicienCreateWithoutDemandesTraiteesInput, TechnicienUncheckedCreateWithoutDemandesTraiteesInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutDemandesTraiteesInput
    connect?: TechnicienWhereUniqueInput
  }

  export type CategorieInterventionCreateNestedOneWithoutDemandesInput = {
    create?: XOR<CategorieInterventionCreateWithoutDemandesInput, CategorieInterventionUncheckedCreateWithoutDemandesInput>
    connectOrCreate?: CategorieInterventionCreateOrConnectWithoutDemandesInput
    connect?: CategorieInterventionWhereUniqueInput
  }

  export type CandidatureCreateNestedManyWithoutDemandeInput = {
    create?: XOR<CandidatureCreateWithoutDemandeInput, CandidatureUncheckedCreateWithoutDemandeInput> | CandidatureCreateWithoutDemandeInput[] | CandidatureUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutDemandeInput | CandidatureCreateOrConnectWithoutDemandeInput[]
    createMany?: CandidatureCreateManyDemandeInputEnvelope
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
  }

  export type SignalementCreateNestedManyWithoutDemandeInput = {
    create?: XOR<SignalementCreateWithoutDemandeInput, SignalementUncheckedCreateWithoutDemandeInput> | SignalementCreateWithoutDemandeInput[] | SignalementUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutDemandeInput | SignalementCreateOrConnectWithoutDemandeInput[]
    createMany?: SignalementCreateManyDemandeInputEnvelope
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
  }

  export type CandidatureUncheckedCreateNestedManyWithoutDemandeInput = {
    create?: XOR<CandidatureCreateWithoutDemandeInput, CandidatureUncheckedCreateWithoutDemandeInput> | CandidatureCreateWithoutDemandeInput[] | CandidatureUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutDemandeInput | CandidatureCreateOrConnectWithoutDemandeInput[]
    createMany?: CandidatureCreateManyDemandeInputEnvelope
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
  }

  export type SignalementUncheckedCreateNestedManyWithoutDemandeInput = {
    create?: XOR<SignalementCreateWithoutDemandeInput, SignalementUncheckedCreateWithoutDemandeInput> | SignalementCreateWithoutDemandeInput[] | SignalementUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutDemandeInput | SignalementCreateOrConnectWithoutDemandeInput[]
    createMany?: SignalementCreateManyDemandeInputEnvelope
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
  }

  export type EnumStatutDemandeFieldUpdateOperationsInput = {
    set?: $Enums.StatutDemande
  }

  export type ParticulierUpdateOneRequiredWithoutDemandesNestedInput = {
    create?: XOR<ParticulierCreateWithoutDemandesInput, ParticulierUncheckedCreateWithoutDemandesInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutDemandesInput
    upsert?: ParticulierUpsertWithoutDemandesInput
    connect?: ParticulierWhereUniqueInput
    update?: XOR<XOR<ParticulierUpdateToOneWithWhereWithoutDemandesInput, ParticulierUpdateWithoutDemandesInput>, ParticulierUncheckedUpdateWithoutDemandesInput>
  }

  export type TechnicienUpdateOneWithoutDemandesTraiteesNestedInput = {
    create?: XOR<TechnicienCreateWithoutDemandesTraiteesInput, TechnicienUncheckedCreateWithoutDemandesTraiteesInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutDemandesTraiteesInput
    upsert?: TechnicienUpsertWithoutDemandesTraiteesInput
    disconnect?: TechnicienWhereInput | boolean
    delete?: TechnicienWhereInput | boolean
    connect?: TechnicienWhereUniqueInput
    update?: XOR<XOR<TechnicienUpdateToOneWithWhereWithoutDemandesTraiteesInput, TechnicienUpdateWithoutDemandesTraiteesInput>, TechnicienUncheckedUpdateWithoutDemandesTraiteesInput>
  }

  export type CategorieInterventionUpdateOneRequiredWithoutDemandesNestedInput = {
    create?: XOR<CategorieInterventionCreateWithoutDemandesInput, CategorieInterventionUncheckedCreateWithoutDemandesInput>
    connectOrCreate?: CategorieInterventionCreateOrConnectWithoutDemandesInput
    upsert?: CategorieInterventionUpsertWithoutDemandesInput
    connect?: CategorieInterventionWhereUniqueInput
    update?: XOR<XOR<CategorieInterventionUpdateToOneWithWhereWithoutDemandesInput, CategorieInterventionUpdateWithoutDemandesInput>, CategorieInterventionUncheckedUpdateWithoutDemandesInput>
  }

  export type CandidatureUpdateManyWithoutDemandeNestedInput = {
    create?: XOR<CandidatureCreateWithoutDemandeInput, CandidatureUncheckedCreateWithoutDemandeInput> | CandidatureCreateWithoutDemandeInput[] | CandidatureUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutDemandeInput | CandidatureCreateOrConnectWithoutDemandeInput[]
    upsert?: CandidatureUpsertWithWhereUniqueWithoutDemandeInput | CandidatureUpsertWithWhereUniqueWithoutDemandeInput[]
    createMany?: CandidatureCreateManyDemandeInputEnvelope
    set?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    disconnect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    delete?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    update?: CandidatureUpdateWithWhereUniqueWithoutDemandeInput | CandidatureUpdateWithWhereUniqueWithoutDemandeInput[]
    updateMany?: CandidatureUpdateManyWithWhereWithoutDemandeInput | CandidatureUpdateManyWithWhereWithoutDemandeInput[]
    deleteMany?: CandidatureScalarWhereInput | CandidatureScalarWhereInput[]
  }

  export type SignalementUpdateManyWithoutDemandeNestedInput = {
    create?: XOR<SignalementCreateWithoutDemandeInput, SignalementUncheckedCreateWithoutDemandeInput> | SignalementCreateWithoutDemandeInput[] | SignalementUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutDemandeInput | SignalementCreateOrConnectWithoutDemandeInput[]
    upsert?: SignalementUpsertWithWhereUniqueWithoutDemandeInput | SignalementUpsertWithWhereUniqueWithoutDemandeInput[]
    createMany?: SignalementCreateManyDemandeInputEnvelope
    set?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    disconnect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    delete?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    update?: SignalementUpdateWithWhereUniqueWithoutDemandeInput | SignalementUpdateWithWhereUniqueWithoutDemandeInput[]
    updateMany?: SignalementUpdateManyWithWhereWithoutDemandeInput | SignalementUpdateManyWithWhereWithoutDemandeInput[]
    deleteMany?: SignalementScalarWhereInput | SignalementScalarWhereInput[]
  }

  export type CandidatureUncheckedUpdateManyWithoutDemandeNestedInput = {
    create?: XOR<CandidatureCreateWithoutDemandeInput, CandidatureUncheckedCreateWithoutDemandeInput> | CandidatureCreateWithoutDemandeInput[] | CandidatureUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: CandidatureCreateOrConnectWithoutDemandeInput | CandidatureCreateOrConnectWithoutDemandeInput[]
    upsert?: CandidatureUpsertWithWhereUniqueWithoutDemandeInput | CandidatureUpsertWithWhereUniqueWithoutDemandeInput[]
    createMany?: CandidatureCreateManyDemandeInputEnvelope
    set?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    disconnect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    delete?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    connect?: CandidatureWhereUniqueInput | CandidatureWhereUniqueInput[]
    update?: CandidatureUpdateWithWhereUniqueWithoutDemandeInput | CandidatureUpdateWithWhereUniqueWithoutDemandeInput[]
    updateMany?: CandidatureUpdateManyWithWhereWithoutDemandeInput | CandidatureUpdateManyWithWhereWithoutDemandeInput[]
    deleteMany?: CandidatureScalarWhereInput | CandidatureScalarWhereInput[]
  }

  export type SignalementUncheckedUpdateManyWithoutDemandeNestedInput = {
    create?: XOR<SignalementCreateWithoutDemandeInput, SignalementUncheckedCreateWithoutDemandeInput> | SignalementCreateWithoutDemandeInput[] | SignalementUncheckedCreateWithoutDemandeInput[]
    connectOrCreate?: SignalementCreateOrConnectWithoutDemandeInput | SignalementCreateOrConnectWithoutDemandeInput[]
    upsert?: SignalementUpsertWithWhereUniqueWithoutDemandeInput | SignalementUpsertWithWhereUniqueWithoutDemandeInput[]
    createMany?: SignalementCreateManyDemandeInputEnvelope
    set?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    disconnect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    delete?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    connect?: SignalementWhereUniqueInput | SignalementWhereUniqueInput[]
    update?: SignalementUpdateWithWhereUniqueWithoutDemandeInput | SignalementUpdateWithWhereUniqueWithoutDemandeInput[]
    updateMany?: SignalementUpdateManyWithWhereWithoutDemandeInput | SignalementUpdateManyWithWhereWithoutDemandeInput[]
    deleteMany?: SignalementScalarWhereInput | SignalementScalarWhereInput[]
  }

  export type DemandeInterventionCreateNestedOneWithoutCandidaturesInput = {
    create?: XOR<DemandeInterventionCreateWithoutCandidaturesInput, DemandeInterventionUncheckedCreateWithoutCandidaturesInput>
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutCandidaturesInput
    connect?: DemandeInterventionWhereUniqueInput
  }

  export type TechnicienCreateNestedOneWithoutCandidaturesInput = {
    create?: XOR<TechnicienCreateWithoutCandidaturesInput, TechnicienUncheckedCreateWithoutCandidaturesInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutCandidaturesInput
    connect?: TechnicienWhereUniqueInput
  }

  export type EnumStatutCandidatureFieldUpdateOperationsInput = {
    set?: $Enums.StatutCandidature
  }

  export type DemandeInterventionUpdateOneRequiredWithoutCandidaturesNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutCandidaturesInput, DemandeInterventionUncheckedCreateWithoutCandidaturesInput>
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutCandidaturesInput
    upsert?: DemandeInterventionUpsertWithoutCandidaturesInput
    connect?: DemandeInterventionWhereUniqueInput
    update?: XOR<XOR<DemandeInterventionUpdateToOneWithWhereWithoutCandidaturesInput, DemandeInterventionUpdateWithoutCandidaturesInput>, DemandeInterventionUncheckedUpdateWithoutCandidaturesInput>
  }

  export type TechnicienUpdateOneRequiredWithoutCandidaturesNestedInput = {
    create?: XOR<TechnicienCreateWithoutCandidaturesInput, TechnicienUncheckedCreateWithoutCandidaturesInput>
    connectOrCreate?: TechnicienCreateOrConnectWithoutCandidaturesInput
    upsert?: TechnicienUpsertWithoutCandidaturesInput
    connect?: TechnicienWhereUniqueInput
    update?: XOR<XOR<TechnicienUpdateToOneWithWhereWithoutCandidaturesInput, TechnicienUpdateWithoutCandidaturesInput>, TechnicienUncheckedUpdateWithoutCandidaturesInput>
  }

  export type ParticulierCreateNestedOneWithoutAvisInput = {
    create?: XOR<ParticulierCreateWithoutAvisInput, ParticulierUncheckedCreateWithoutAvisInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutAvisInput
    connect?: ParticulierWhereUniqueInput
  }

  export type ParticulierUpdateOneRequiredWithoutAvisNestedInput = {
    create?: XOR<ParticulierCreateWithoutAvisInput, ParticulierUncheckedCreateWithoutAvisInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutAvisInput
    upsert?: ParticulierUpsertWithoutAvisInput
    connect?: ParticulierWhereUniqueInput
    update?: XOR<XOR<ParticulierUpdateToOneWithWhereWithoutAvisInput, ParticulierUpdateWithoutAvisInput>, ParticulierUncheckedUpdateWithoutAvisInput>
  }

  export type ParticulierCreateNestedOneWithoutSignalementsInput = {
    create?: XOR<ParticulierCreateWithoutSignalementsInput, ParticulierUncheckedCreateWithoutSignalementsInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutSignalementsInput
    connect?: ParticulierWhereUniqueInput
  }

  export type DemandeInterventionCreateNestedOneWithoutSignalementsInput = {
    create?: XOR<DemandeInterventionCreateWithoutSignalementsInput, DemandeInterventionUncheckedCreateWithoutSignalementsInput>
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutSignalementsInput
    connect?: DemandeInterventionWhereUniqueInput
  }

  export type EnumStatutSignalementFieldUpdateOperationsInput = {
    set?: $Enums.StatutSignalement
  }

  export type ParticulierUpdateOneRequiredWithoutSignalementsNestedInput = {
    create?: XOR<ParticulierCreateWithoutSignalementsInput, ParticulierUncheckedCreateWithoutSignalementsInput>
    connectOrCreate?: ParticulierCreateOrConnectWithoutSignalementsInput
    upsert?: ParticulierUpsertWithoutSignalementsInput
    connect?: ParticulierWhereUniqueInput
    update?: XOR<XOR<ParticulierUpdateToOneWithWhereWithoutSignalementsInput, ParticulierUpdateWithoutSignalementsInput>, ParticulierUncheckedUpdateWithoutSignalementsInput>
  }

  export type DemandeInterventionUpdateOneRequiredWithoutSignalementsNestedInput = {
    create?: XOR<DemandeInterventionCreateWithoutSignalementsInput, DemandeInterventionUncheckedCreateWithoutSignalementsInput>
    connectOrCreate?: DemandeInterventionCreateOrConnectWithoutSignalementsInput
    upsert?: DemandeInterventionUpsertWithoutSignalementsInput
    connect?: DemandeInterventionWhereUniqueInput
    update?: XOR<XOR<DemandeInterventionUpdateToOneWithWhereWithoutSignalementsInput, DemandeInterventionUpdateWithoutSignalementsInput>, DemandeInterventionUncheckedUpdateWithoutSignalementsInput>
  }

  export type UtilisateurCreateNestedOneWithoutSupportsInput = {
    create?: XOR<UtilisateurCreateWithoutSupportsInput, UtilisateurUncheckedCreateWithoutSupportsInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutSupportsInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type EnumStatutSupportFieldUpdateOperationsInput = {
    set?: $Enums.StatutSupport
  }

  export type UtilisateurUpdateOneRequiredWithoutSupportsNestedInput = {
    create?: XOR<UtilisateurCreateWithoutSupportsInput, UtilisateurUncheckedCreateWithoutSupportsInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutSupportsInput
    upsert?: UtilisateurUpsertWithoutSupportsInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutSupportsInput, UtilisateurUpdateWithoutSupportsInput>, UtilisateurUncheckedUpdateWithoutSupportsInput>
  }

  export type UtilisateurCreateNestedOneWithoutAdministrateurInput = {
    create?: XOR<UtilisateurCreateWithoutAdministrateurInput, UtilisateurUncheckedCreateWithoutAdministrateurInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutAdministrateurInput
    connect?: UtilisateurWhereUniqueInput
  }

  export type UtilisateurUpdateOneRequiredWithoutAdministrateurNestedInput = {
    create?: XOR<UtilisateurCreateWithoutAdministrateurInput, UtilisateurUncheckedCreateWithoutAdministrateurInput>
    connectOrCreate?: UtilisateurCreateOrConnectWithoutAdministrateurInput
    upsert?: UtilisateurUpsertWithoutAdministrateurInput
    connect?: UtilisateurWhereUniqueInput
    update?: XOR<XOR<UtilisateurUpdateToOneWithWhereWithoutAdministrateurInput, UtilisateurUpdateWithoutAdministrateurInput>, UtilisateurUncheckedUpdateWithoutAdministrateurInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedFloatNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedFloatNullableFilter<$PrismaModel>
    _min?: NestedFloatNullableFilter<$PrismaModel>
    _max?: NestedFloatNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumStatutDemandeFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutDemande | EnumStatutDemandeFieldRefInput<$PrismaModel>
    in?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutDemandeFilter<$PrismaModel> | $Enums.StatutDemande
  }

  export type NestedEnumStatutDemandeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutDemande | EnumStatutDemandeFieldRefInput<$PrismaModel>
    in?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutDemande[] | ListEnumStatutDemandeFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutDemandeWithAggregatesFilter<$PrismaModel> | $Enums.StatutDemande
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutDemandeFilter<$PrismaModel>
    _max?: NestedEnumStatutDemandeFilter<$PrismaModel>
  }

  export type NestedEnumStatutCandidatureFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCandidature | EnumStatutCandidatureFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCandidatureFilter<$PrismaModel> | $Enums.StatutCandidature
  }

  export type NestedEnumStatutCandidatureWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutCandidature | EnumStatutCandidatureFieldRefInput<$PrismaModel>
    in?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutCandidature[] | ListEnumStatutCandidatureFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutCandidatureWithAggregatesFilter<$PrismaModel> | $Enums.StatutCandidature
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutCandidatureFilter<$PrismaModel>
    _max?: NestedEnumStatutCandidatureFilter<$PrismaModel>
  }

  export type NestedEnumStatutSignalementFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSignalement | EnumStatutSignalementFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSignalementFilter<$PrismaModel> | $Enums.StatutSignalement
  }

  export type NestedEnumStatutSignalementWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSignalement | EnumStatutSignalementFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSignalement[] | ListEnumStatutSignalementFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSignalementWithAggregatesFilter<$PrismaModel> | $Enums.StatutSignalement
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutSignalementFilter<$PrismaModel>
    _max?: NestedEnumStatutSignalementFilter<$PrismaModel>
  }

  export type NestedEnumStatutSupportFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSupport | EnumStatutSupportFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSupportFilter<$PrismaModel> | $Enums.StatutSupport
  }

  export type NestedEnumStatutSupportWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.StatutSupport | EnumStatutSupportFieldRefInput<$PrismaModel>
    in?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    notIn?: $Enums.StatutSupport[] | ListEnumStatutSupportFieldRefInput<$PrismaModel>
    not?: NestedEnumStatutSupportWithAggregatesFilter<$PrismaModel> | $Enums.StatutSupport
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumStatutSupportFilter<$PrismaModel>
    _max?: NestedEnumStatutSupportFilter<$PrismaModel>
  }

  export type ActivationTokenCreateWithoutUserInput = {
    id?: string
    token: string
    used?: boolean
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type ActivationTokenUncheckedCreateWithoutUserInput = {
    id?: string
    token: string
    used?: boolean
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type ActivationTokenCreateOrConnectWithoutUserInput = {
    where: ActivationTokenWhereUniqueInput
    create: XOR<ActivationTokenCreateWithoutUserInput, ActivationTokenUncheckedCreateWithoutUserInput>
  }

  export type ActivationTokenCreateManyUserInputEnvelope = {
    data: ActivationTokenCreateManyUserInput | ActivationTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type ActivationTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: ActivationTokenWhereUniqueInput
    update: XOR<ActivationTokenUpdateWithoutUserInput, ActivationTokenUncheckedUpdateWithoutUserInput>
    create: XOR<ActivationTokenCreateWithoutUserInput, ActivationTokenUncheckedCreateWithoutUserInput>
  }

  export type ActivationTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: ActivationTokenWhereUniqueInput
    data: XOR<ActivationTokenUpdateWithoutUserInput, ActivationTokenUncheckedUpdateWithoutUserInput>
  }

  export type ActivationTokenUpdateManyWithWhereWithoutUserInput = {
    where: ActivationTokenScalarWhereInput
    data: XOR<ActivationTokenUpdateManyMutationInput, ActivationTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type ActivationTokenScalarWhereInput = {
    AND?: ActivationTokenScalarWhereInput | ActivationTokenScalarWhereInput[]
    OR?: ActivationTokenScalarWhereInput[]
    NOT?: ActivationTokenScalarWhereInput | ActivationTokenScalarWhereInput[]
    id?: StringFilter<"ActivationToken"> | string
    token?: StringFilter<"ActivationToken"> | string
    userId?: StringFilter<"ActivationToken"> | string
    used?: BoolFilter<"ActivationToken"> | boolean
    expiresAt?: DateTimeFilter<"ActivationToken"> | Date | string
    createdAt?: DateTimeFilter<"ActivationToken"> | Date | string
  }

  export type UserCreateWithoutActivationTokensInput = {
    id?: string
    email: string
    password: string
    firstName?: string | null
    lastName?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUncheckedCreateWithoutActivationTokensInput = {
    id?: string
    email: string
    password: string
    firstName?: string | null
    lastName?: string | null
    isVerified?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserCreateOrConnectWithoutActivationTokensInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutActivationTokensInput, UserUncheckedCreateWithoutActivationTokensInput>
  }

  export type UserUpsertWithoutActivationTokensInput = {
    update: XOR<UserUpdateWithoutActivationTokensInput, UserUncheckedUpdateWithoutActivationTokensInput>
    create: XOR<UserCreateWithoutActivationTokensInput, UserUncheckedCreateWithoutActivationTokensInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutActivationTokensInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutActivationTokensInput, UserUncheckedUpdateWithoutActivationTokensInput>
  }

  export type UserUpdateWithoutActivationTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateWithoutActivationTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: StringFieldUpdateOperationsInput | string
    firstName?: NullableStringFieldUpdateOperationsInput | string | null
    lastName?: NullableStringFieldUpdateOperationsInput | string | null
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ParticulierCreateWithoutUtilisateurInput = {
    id?: string
    demandes?: DemandeInterventionCreateNestedManyWithoutParticulierInput
    avis?: AvisCreateNestedManyWithoutParticulierInput
    signalements?: SignalementCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierUncheckedCreateWithoutUtilisateurInput = {
    id?: string
    demandes?: DemandeInterventionUncheckedCreateNestedManyWithoutParticulierInput
    avis?: AvisUncheckedCreateNestedManyWithoutParticulierInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierCreateOrConnectWithoutUtilisateurInput = {
    where: ParticulierWhereUniqueInput
    create: XOR<ParticulierCreateWithoutUtilisateurInput, ParticulierUncheckedCreateWithoutUtilisateurInput>
  }

  export type TechnicienCreateWithoutUtilisateurInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    createdAt?: Date | string
    candidatures?: CandidatureCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienUncheckedCreateWithoutUtilisateurInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceUncheckedCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceUncheckedCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionUncheckedCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienCreateOrConnectWithoutUtilisateurInput = {
    where: TechnicienWhereUniqueInput
    create: XOR<TechnicienCreateWithoutUtilisateurInput, TechnicienUncheckedCreateWithoutUtilisateurInput>
  }

  export type AdministrateurCreateWithoutUtilisateurInput = {
    id?: string
    coordonnees?: string | null
  }

  export type AdministrateurUncheckedCreateWithoutUtilisateurInput = {
    id?: string
    coordonnees?: string | null
  }

  export type AdministrateurCreateOrConnectWithoutUtilisateurInput = {
    where: AdministrateurWhereUniqueInput
    create: XOR<AdministrateurCreateWithoutUtilisateurInput, AdministrateurUncheckedCreateWithoutUtilisateurInput>
  }

  export type SupportCreateWithoutUtilisateurInput = {
    id?: string
    message: string
    statut: $Enums.StatutSupport
    dateCreation?: Date | string
    dateReponse?: Date | string | null
  }

  export type SupportUncheckedCreateWithoutUtilisateurInput = {
    id?: string
    message: string
    statut: $Enums.StatutSupport
    dateCreation?: Date | string
    dateReponse?: Date | string | null
  }

  export type SupportCreateOrConnectWithoutUtilisateurInput = {
    where: SupportWhereUniqueInput
    create: XOR<SupportCreateWithoutUtilisateurInput, SupportUncheckedCreateWithoutUtilisateurInput>
  }

  export type SupportCreateManyUtilisateurInputEnvelope = {
    data: SupportCreateManyUtilisateurInput | SupportCreateManyUtilisateurInput[]
    skipDuplicates?: boolean
  }

  export type ParticulierUpsertWithoutUtilisateurInput = {
    update: XOR<ParticulierUpdateWithoutUtilisateurInput, ParticulierUncheckedUpdateWithoutUtilisateurInput>
    create: XOR<ParticulierCreateWithoutUtilisateurInput, ParticulierUncheckedCreateWithoutUtilisateurInput>
    where?: ParticulierWhereInput
  }

  export type ParticulierUpdateToOneWithWhereWithoutUtilisateurInput = {
    where?: ParticulierWhereInput
    data: XOR<ParticulierUpdateWithoutUtilisateurInput, ParticulierUncheckedUpdateWithoutUtilisateurInput>
  }

  export type ParticulierUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    demandes?: DemandeInterventionUpdateManyWithoutParticulierNestedInput
    avis?: AvisUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUpdateManyWithoutParticulierNestedInput
  }

  export type ParticulierUncheckedUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    demandes?: DemandeInterventionUncheckedUpdateManyWithoutParticulierNestedInput
    avis?: AvisUncheckedUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutParticulierNestedInput
  }

  export type TechnicienUpsertWithoutUtilisateurInput = {
    update: XOR<TechnicienUpdateWithoutUtilisateurInput, TechnicienUncheckedUpdateWithoutUtilisateurInput>
    create: XOR<TechnicienCreateWithoutUtilisateurInput, TechnicienUncheckedCreateWithoutUtilisateurInput>
    where?: TechnicienWhereInput
  }

  export type TechnicienUpdateToOneWithWhereWithoutUtilisateurInput = {
    where?: TechnicienWhereInput
    data: XOR<TechnicienUpdateWithoutUtilisateurInput, TechnicienUncheckedUpdateWithoutUtilisateurInput>
  }

  export type TechnicienUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienUncheckedUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUncheckedUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUncheckedUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUncheckedUpdateManyWithoutTechnicienNestedInput
  }

  export type AdministrateurUpsertWithoutUtilisateurInput = {
    update: XOR<AdministrateurUpdateWithoutUtilisateurInput, AdministrateurUncheckedUpdateWithoutUtilisateurInput>
    create: XOR<AdministrateurCreateWithoutUtilisateurInput, AdministrateurUncheckedCreateWithoutUtilisateurInput>
    where?: AdministrateurWhereInput
  }

  export type AdministrateurUpdateToOneWithWhereWithoutUtilisateurInput = {
    where?: AdministrateurWhereInput
    data: XOR<AdministrateurUpdateWithoutUtilisateurInput, AdministrateurUncheckedUpdateWithoutUtilisateurInput>
  }

  export type AdministrateurUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    coordonnees?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AdministrateurUncheckedUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    coordonnees?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type SupportUpsertWithWhereUniqueWithoutUtilisateurInput = {
    where: SupportWhereUniqueInput
    update: XOR<SupportUpdateWithoutUtilisateurInput, SupportUncheckedUpdateWithoutUtilisateurInput>
    create: XOR<SupportCreateWithoutUtilisateurInput, SupportUncheckedCreateWithoutUtilisateurInput>
  }

  export type SupportUpdateWithWhereUniqueWithoutUtilisateurInput = {
    where: SupportWhereUniqueInput
    data: XOR<SupportUpdateWithoutUtilisateurInput, SupportUncheckedUpdateWithoutUtilisateurInput>
  }

  export type SupportUpdateManyWithWhereWithoutUtilisateurInput = {
    where: SupportScalarWhereInput
    data: XOR<SupportUpdateManyMutationInput, SupportUncheckedUpdateManyWithoutUtilisateurInput>
  }

  export type SupportScalarWhereInput = {
    AND?: SupportScalarWhereInput | SupportScalarWhereInput[]
    OR?: SupportScalarWhereInput[]
    NOT?: SupportScalarWhereInput | SupportScalarWhereInput[]
    id?: StringFilter<"Support"> | string
    message?: StringFilter<"Support"> | string
    statut?: EnumStatutSupportFilter<"Support"> | $Enums.StatutSupport
    dateCreation?: DateTimeFilter<"Support"> | Date | string
    dateReponse?: DateTimeNullableFilter<"Support"> | Date | string | null
    utilisateurId?: StringFilter<"Support"> | string
  }

  export type UtilisateurCreateWithoutParticulierInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    technicien?: TechnicienCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurCreateNestedOneWithoutUtilisateurInput
    supports?: SupportCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutParticulierInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    technicien?: TechnicienUncheckedCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurUncheckedCreateNestedOneWithoutUtilisateurInput
    supports?: SupportUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutParticulierInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutParticulierInput, UtilisateurUncheckedCreateWithoutParticulierInput>
  }

  export type DemandeInterventionCreateWithoutParticulierInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    createdAt?: Date | string
    technicien?: TechnicienCreateNestedOneWithoutDemandesTraiteesInput
    categorie: CategorieInterventionCreateNestedOneWithoutDemandesInput
    candidatures?: CandidatureCreateNestedManyWithoutDemandeInput
    signalements?: SignalementCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionUncheckedCreateWithoutParticulierInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    technicienId?: string | null
    categorieId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutDemandeInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionCreateOrConnectWithoutParticulierInput = {
    where: DemandeInterventionWhereUniqueInput
    create: XOR<DemandeInterventionCreateWithoutParticulierInput, DemandeInterventionUncheckedCreateWithoutParticulierInput>
  }

  export type DemandeInterventionCreateManyParticulierInputEnvelope = {
    data: DemandeInterventionCreateManyParticulierInput | DemandeInterventionCreateManyParticulierInput[]
    skipDuplicates?: boolean
  }

  export type AvisCreateWithoutParticulierInput = {
    id?: string
    note: number
    commentaire: string
    date?: Date | string
  }

  export type AvisUncheckedCreateWithoutParticulierInput = {
    id?: string
    note: number
    commentaire: string
    date?: Date | string
  }

  export type AvisCreateOrConnectWithoutParticulierInput = {
    where: AvisWhereUniqueInput
    create: XOR<AvisCreateWithoutParticulierInput, AvisUncheckedCreateWithoutParticulierInput>
  }

  export type AvisCreateManyParticulierInputEnvelope = {
    data: AvisCreateManyParticulierInput | AvisCreateManyParticulierInput[]
    skipDuplicates?: boolean
  }

  export type SignalementCreateWithoutParticulierInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    createdAt?: Date | string
    demande: DemandeInterventionCreateNestedOneWithoutSignalementsInput
  }

  export type SignalementUncheckedCreateWithoutParticulierInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    demandeId: string
    createdAt?: Date | string
  }

  export type SignalementCreateOrConnectWithoutParticulierInput = {
    where: SignalementWhereUniqueInput
    create: XOR<SignalementCreateWithoutParticulierInput, SignalementUncheckedCreateWithoutParticulierInput>
  }

  export type SignalementCreateManyParticulierInputEnvelope = {
    data: SignalementCreateManyParticulierInput | SignalementCreateManyParticulierInput[]
    skipDuplicates?: boolean
  }

  export type UtilisateurUpsertWithoutParticulierInput = {
    update: XOR<UtilisateurUpdateWithoutParticulierInput, UtilisateurUncheckedUpdateWithoutParticulierInput>
    create: XOR<UtilisateurCreateWithoutParticulierInput, UtilisateurUncheckedCreateWithoutParticulierInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutParticulierInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutParticulierInput, UtilisateurUncheckedUpdateWithoutParticulierInput>
  }

  export type UtilisateurUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    technicien?: TechnicienUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    technicien?: TechnicienUncheckedUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUncheckedUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type DemandeInterventionUpsertWithWhereUniqueWithoutParticulierInput = {
    where: DemandeInterventionWhereUniqueInput
    update: XOR<DemandeInterventionUpdateWithoutParticulierInput, DemandeInterventionUncheckedUpdateWithoutParticulierInput>
    create: XOR<DemandeInterventionCreateWithoutParticulierInput, DemandeInterventionUncheckedCreateWithoutParticulierInput>
  }

  export type DemandeInterventionUpdateWithWhereUniqueWithoutParticulierInput = {
    where: DemandeInterventionWhereUniqueInput
    data: XOR<DemandeInterventionUpdateWithoutParticulierInput, DemandeInterventionUncheckedUpdateWithoutParticulierInput>
  }

  export type DemandeInterventionUpdateManyWithWhereWithoutParticulierInput = {
    where: DemandeInterventionScalarWhereInput
    data: XOR<DemandeInterventionUpdateManyMutationInput, DemandeInterventionUncheckedUpdateManyWithoutParticulierInput>
  }

  export type DemandeInterventionScalarWhereInput = {
    AND?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
    OR?: DemandeInterventionScalarWhereInput[]
    NOT?: DemandeInterventionScalarWhereInput | DemandeInterventionScalarWhereInput[]
    id?: StringFilter<"DemandeIntervention"> | string
    description?: StringFilter<"DemandeIntervention"> | string
    date?: DateTimeFilter<"DemandeIntervention"> | Date | string
    statut?: EnumStatutDemandeFilter<"DemandeIntervention"> | $Enums.StatutDemande
    particulierId?: StringFilter<"DemandeIntervention"> | string
    technicienId?: StringNullableFilter<"DemandeIntervention"> | string | null
    categorieId?: StringFilter<"DemandeIntervention"> | string
    createdAt?: DateTimeFilter<"DemandeIntervention"> | Date | string
  }

  export type AvisUpsertWithWhereUniqueWithoutParticulierInput = {
    where: AvisWhereUniqueInput
    update: XOR<AvisUpdateWithoutParticulierInput, AvisUncheckedUpdateWithoutParticulierInput>
    create: XOR<AvisCreateWithoutParticulierInput, AvisUncheckedCreateWithoutParticulierInput>
  }

  export type AvisUpdateWithWhereUniqueWithoutParticulierInput = {
    where: AvisWhereUniqueInput
    data: XOR<AvisUpdateWithoutParticulierInput, AvisUncheckedUpdateWithoutParticulierInput>
  }

  export type AvisUpdateManyWithWhereWithoutParticulierInput = {
    where: AvisScalarWhereInput
    data: XOR<AvisUpdateManyMutationInput, AvisUncheckedUpdateManyWithoutParticulierInput>
  }

  export type AvisScalarWhereInput = {
    AND?: AvisScalarWhereInput | AvisScalarWhereInput[]
    OR?: AvisScalarWhereInput[]
    NOT?: AvisScalarWhereInput | AvisScalarWhereInput[]
    id?: StringFilter<"Avis"> | string
    note?: IntFilter<"Avis"> | number
    commentaire?: StringFilter<"Avis"> | string
    date?: DateTimeFilter<"Avis"> | Date | string
    particulierId?: StringFilter<"Avis"> | string
  }

  export type SignalementUpsertWithWhereUniqueWithoutParticulierInput = {
    where: SignalementWhereUniqueInput
    update: XOR<SignalementUpdateWithoutParticulierInput, SignalementUncheckedUpdateWithoutParticulierInput>
    create: XOR<SignalementCreateWithoutParticulierInput, SignalementUncheckedCreateWithoutParticulierInput>
  }

  export type SignalementUpdateWithWhereUniqueWithoutParticulierInput = {
    where: SignalementWhereUniqueInput
    data: XOR<SignalementUpdateWithoutParticulierInput, SignalementUncheckedUpdateWithoutParticulierInput>
  }

  export type SignalementUpdateManyWithWhereWithoutParticulierInput = {
    where: SignalementScalarWhereInput
    data: XOR<SignalementUpdateManyMutationInput, SignalementUncheckedUpdateManyWithoutParticulierInput>
  }

  export type SignalementScalarWhereInput = {
    AND?: SignalementScalarWhereInput | SignalementScalarWhereInput[]
    OR?: SignalementScalarWhereInput[]
    NOT?: SignalementScalarWhereInput | SignalementScalarWhereInput[]
    id?: StringFilter<"Signalement"> | string
    motif?: StringFilter<"Signalement"> | string
    description?: StringFilter<"Signalement"> | string
    statut?: EnumStatutSignalementFilter<"Signalement"> | $Enums.StatutSignalement
    particulierId?: StringFilter<"Signalement"> | string
    demandeId?: StringFilter<"Signalement"> | string
    createdAt?: DateTimeFilter<"Signalement"> | Date | string
  }

  export type UtilisateurCreateWithoutTechnicienInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurCreateNestedOneWithoutUtilisateurInput
    supports?: SupportCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutTechnicienInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierUncheckedCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurUncheckedCreateNestedOneWithoutUtilisateurInput
    supports?: SupportUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutTechnicienInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutTechnicienInput, UtilisateurUncheckedCreateWithoutTechnicienInput>
  }

  export type CandidatureCreateWithoutTechnicienInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    demande: DemandeInterventionCreateNestedOneWithoutCandidaturesInput
  }

  export type CandidatureUncheckedCreateWithoutTechnicienInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    demandeId: string
  }

  export type CandidatureCreateOrConnectWithoutTechnicienInput = {
    where: CandidatureWhereUniqueInput
    create: XOR<CandidatureCreateWithoutTechnicienInput, CandidatureUncheckedCreateWithoutTechnicienInput>
  }

  export type CandidatureCreateManyTechnicienInputEnvelope = {
    data: CandidatureCreateManyTechnicienInput | CandidatureCreateManyTechnicienInput[]
    skipDuplicates?: boolean
  }

  export type CompetenceCreateWithoutTechniciensInput = {
    id?: string
    description: string
    niveau: string
    categorie: string
  }

  export type CompetenceUncheckedCreateWithoutTechniciensInput = {
    id?: string
    description: string
    niveau: string
    categorie: string
  }

  export type CompetenceCreateOrConnectWithoutTechniciensInput = {
    where: CompetenceWhereUniqueInput
    create: XOR<CompetenceCreateWithoutTechniciensInput, CompetenceUncheckedCreateWithoutTechniciensInput>
  }

  export type ExperienceCreateWithoutTechnicienInput = {
    id?: string
    nombreAnnees: number
    description: string
    periodeDebut: Date | string
    periodeFin?: Date | string | null
  }

  export type ExperienceUncheckedCreateWithoutTechnicienInput = {
    id?: string
    nombreAnnees: number
    description: string
    periodeDebut: Date | string
    periodeFin?: Date | string | null
  }

  export type ExperienceCreateOrConnectWithoutTechnicienInput = {
    where: ExperienceWhereUniqueInput
    create: XOR<ExperienceCreateWithoutTechnicienInput, ExperienceUncheckedCreateWithoutTechnicienInput>
  }

  export type ExperienceCreateManyTechnicienInputEnvelope = {
    data: ExperienceCreateManyTechnicienInput | ExperienceCreateManyTechnicienInput[]
    skipDuplicates?: boolean
  }

  export type DemandeInterventionCreateWithoutTechnicienInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    createdAt?: Date | string
    particulier: ParticulierCreateNestedOneWithoutDemandesInput
    categorie: CategorieInterventionCreateNestedOneWithoutDemandesInput
    candidatures?: CandidatureCreateNestedManyWithoutDemandeInput
    signalements?: SignalementCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionUncheckedCreateWithoutTechnicienInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    categorieId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutDemandeInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionCreateOrConnectWithoutTechnicienInput = {
    where: DemandeInterventionWhereUniqueInput
    create: XOR<DemandeInterventionCreateWithoutTechnicienInput, DemandeInterventionUncheckedCreateWithoutTechnicienInput>
  }

  export type DemandeInterventionCreateManyTechnicienInputEnvelope = {
    data: DemandeInterventionCreateManyTechnicienInput | DemandeInterventionCreateManyTechnicienInput[]
    skipDuplicates?: boolean
  }

  export type UtilisateurUpsertWithoutTechnicienInput = {
    update: XOR<UtilisateurUpdateWithoutTechnicienInput, UtilisateurUncheckedUpdateWithoutTechnicienInput>
    create: XOR<UtilisateurCreateWithoutTechnicienInput, UtilisateurUncheckedCreateWithoutTechnicienInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutTechnicienInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutTechnicienInput, UtilisateurUncheckedUpdateWithoutTechnicienInput>
  }

  export type UtilisateurUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUncheckedUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUncheckedUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type CandidatureUpsertWithWhereUniqueWithoutTechnicienInput = {
    where: CandidatureWhereUniqueInput
    update: XOR<CandidatureUpdateWithoutTechnicienInput, CandidatureUncheckedUpdateWithoutTechnicienInput>
    create: XOR<CandidatureCreateWithoutTechnicienInput, CandidatureUncheckedCreateWithoutTechnicienInput>
  }

  export type CandidatureUpdateWithWhereUniqueWithoutTechnicienInput = {
    where: CandidatureWhereUniqueInput
    data: XOR<CandidatureUpdateWithoutTechnicienInput, CandidatureUncheckedUpdateWithoutTechnicienInput>
  }

  export type CandidatureUpdateManyWithWhereWithoutTechnicienInput = {
    where: CandidatureScalarWhereInput
    data: XOR<CandidatureUpdateManyMutationInput, CandidatureUncheckedUpdateManyWithoutTechnicienInput>
  }

  export type CandidatureScalarWhereInput = {
    AND?: CandidatureScalarWhereInput | CandidatureScalarWhereInput[]
    OR?: CandidatureScalarWhereInput[]
    NOT?: CandidatureScalarWhereInput | CandidatureScalarWhereInput[]
    id?: StringFilter<"Candidature"> | string
    dateC?: DateTimeFilter<"Candidature"> | Date | string
    statut?: EnumStatutCandidatureFilter<"Candidature"> | $Enums.StatutCandidature
    demandeId?: StringFilter<"Candidature"> | string
    technicienId?: StringFilter<"Candidature"> | string
  }

  export type CompetenceUpsertWithWhereUniqueWithoutTechniciensInput = {
    where: CompetenceWhereUniqueInput
    update: XOR<CompetenceUpdateWithoutTechniciensInput, CompetenceUncheckedUpdateWithoutTechniciensInput>
    create: XOR<CompetenceCreateWithoutTechniciensInput, CompetenceUncheckedCreateWithoutTechniciensInput>
  }

  export type CompetenceUpdateWithWhereUniqueWithoutTechniciensInput = {
    where: CompetenceWhereUniqueInput
    data: XOR<CompetenceUpdateWithoutTechniciensInput, CompetenceUncheckedUpdateWithoutTechniciensInput>
  }

  export type CompetenceUpdateManyWithWhereWithoutTechniciensInput = {
    where: CompetenceScalarWhereInput
    data: XOR<CompetenceUpdateManyMutationInput, CompetenceUncheckedUpdateManyWithoutTechniciensInput>
  }

  export type CompetenceScalarWhereInput = {
    AND?: CompetenceScalarWhereInput | CompetenceScalarWhereInput[]
    OR?: CompetenceScalarWhereInput[]
    NOT?: CompetenceScalarWhereInput | CompetenceScalarWhereInput[]
    id?: StringFilter<"Competence"> | string
    description?: StringFilter<"Competence"> | string
    niveau?: StringFilter<"Competence"> | string
    categorie?: StringFilter<"Competence"> | string
  }

  export type ExperienceUpsertWithWhereUniqueWithoutTechnicienInput = {
    where: ExperienceWhereUniqueInput
    update: XOR<ExperienceUpdateWithoutTechnicienInput, ExperienceUncheckedUpdateWithoutTechnicienInput>
    create: XOR<ExperienceCreateWithoutTechnicienInput, ExperienceUncheckedCreateWithoutTechnicienInput>
  }

  export type ExperienceUpdateWithWhereUniqueWithoutTechnicienInput = {
    where: ExperienceWhereUniqueInput
    data: XOR<ExperienceUpdateWithoutTechnicienInput, ExperienceUncheckedUpdateWithoutTechnicienInput>
  }

  export type ExperienceUpdateManyWithWhereWithoutTechnicienInput = {
    where: ExperienceScalarWhereInput
    data: XOR<ExperienceUpdateManyMutationInput, ExperienceUncheckedUpdateManyWithoutTechnicienInput>
  }

  export type ExperienceScalarWhereInput = {
    AND?: ExperienceScalarWhereInput | ExperienceScalarWhereInput[]
    OR?: ExperienceScalarWhereInput[]
    NOT?: ExperienceScalarWhereInput | ExperienceScalarWhereInput[]
    id?: StringFilter<"Experience"> | string
    nombreAnnees?: IntFilter<"Experience"> | number
    description?: StringFilter<"Experience"> | string
    periodeDebut?: DateTimeFilter<"Experience"> | Date | string
    periodeFin?: DateTimeNullableFilter<"Experience"> | Date | string | null
    technicienId?: StringFilter<"Experience"> | string
  }

  export type DemandeInterventionUpsertWithWhereUniqueWithoutTechnicienInput = {
    where: DemandeInterventionWhereUniqueInput
    update: XOR<DemandeInterventionUpdateWithoutTechnicienInput, DemandeInterventionUncheckedUpdateWithoutTechnicienInput>
    create: XOR<DemandeInterventionCreateWithoutTechnicienInput, DemandeInterventionUncheckedCreateWithoutTechnicienInput>
  }

  export type DemandeInterventionUpdateWithWhereUniqueWithoutTechnicienInput = {
    where: DemandeInterventionWhereUniqueInput
    data: XOR<DemandeInterventionUpdateWithoutTechnicienInput, DemandeInterventionUncheckedUpdateWithoutTechnicienInput>
  }

  export type DemandeInterventionUpdateManyWithWhereWithoutTechnicienInput = {
    where: DemandeInterventionScalarWhereInput
    data: XOR<DemandeInterventionUpdateManyMutationInput, DemandeInterventionUncheckedUpdateManyWithoutTechnicienInput>
  }

  export type TechnicienCreateWithoutCompetencesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    createdAt?: Date | string
    utilisateur: UtilisateurCreateNestedOneWithoutTechnicienInput
    candidatures?: CandidatureCreateNestedManyWithoutTechnicienInput
    experiences?: ExperienceCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienUncheckedCreateWithoutCompetencesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    utilisateurId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutTechnicienInput
    experiences?: ExperienceUncheckedCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionUncheckedCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienCreateOrConnectWithoutCompetencesInput = {
    where: TechnicienWhereUniqueInput
    create: XOR<TechnicienCreateWithoutCompetencesInput, TechnicienUncheckedCreateWithoutCompetencesInput>
  }

  export type TechnicienUpsertWithWhereUniqueWithoutCompetencesInput = {
    where: TechnicienWhereUniqueInput
    update: XOR<TechnicienUpdateWithoutCompetencesInput, TechnicienUncheckedUpdateWithoutCompetencesInput>
    create: XOR<TechnicienCreateWithoutCompetencesInput, TechnicienUncheckedCreateWithoutCompetencesInput>
  }

  export type TechnicienUpdateWithWhereUniqueWithoutCompetencesInput = {
    where: TechnicienWhereUniqueInput
    data: XOR<TechnicienUpdateWithoutCompetencesInput, TechnicienUncheckedUpdateWithoutCompetencesInput>
  }

  export type TechnicienUpdateManyWithWhereWithoutCompetencesInput = {
    where: TechnicienScalarWhereInput
    data: XOR<TechnicienUpdateManyMutationInput, TechnicienUncheckedUpdateManyWithoutCompetencesInput>
  }

  export type TechnicienScalarWhereInput = {
    AND?: TechnicienScalarWhereInput | TechnicienScalarWhereInput[]
    OR?: TechnicienScalarWhereInput[]
    NOT?: TechnicienScalarWhereInput | TechnicienScalarWhereInput[]
    id?: StringFilter<"Technicien"> | string
    tarifHoraire?: FloatNullableFilter<"Technicien"> | number | null
    disponibilite?: BoolFilter<"Technicien"> | boolean
    adresse?: StringNullableFilter<"Technicien"> | string | null
    photoProfil?: StringNullableFilter<"Technicien"> | string | null
    statutTech?: StringNullableFilter<"Technicien"> | string | null
    cniRecto?: StringNullableFilter<"Technicien"> | string | null
    cniVerso?: StringNullableFilter<"Technicien"> | string | null
    dateInscription?: DateTimeFilter<"Technicien"> | Date | string
    utilisateurId?: StringFilter<"Technicien"> | string
    createdAt?: DateTimeFilter<"Technicien"> | Date | string
  }

  export type TechnicienCreateWithoutExperiencesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    createdAt?: Date | string
    utilisateur: UtilisateurCreateNestedOneWithoutTechnicienInput
    candidatures?: CandidatureCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceCreateNestedManyWithoutTechniciensInput
    demandesTraitees?: DemandeInterventionCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienUncheckedCreateWithoutExperiencesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    utilisateurId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceUncheckedCreateNestedManyWithoutTechniciensInput
    demandesTraitees?: DemandeInterventionUncheckedCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienCreateOrConnectWithoutExperiencesInput = {
    where: TechnicienWhereUniqueInput
    create: XOR<TechnicienCreateWithoutExperiencesInput, TechnicienUncheckedCreateWithoutExperiencesInput>
  }

  export type TechnicienUpsertWithoutExperiencesInput = {
    update: XOR<TechnicienUpdateWithoutExperiencesInput, TechnicienUncheckedUpdateWithoutExperiencesInput>
    create: XOR<TechnicienCreateWithoutExperiencesInput, TechnicienUncheckedCreateWithoutExperiencesInput>
    where?: TechnicienWhereInput
  }

  export type TechnicienUpdateToOneWithWhereWithoutExperiencesInput = {
    where?: TechnicienWhereInput
    data: XOR<TechnicienUpdateWithoutExperiencesInput, TechnicienUncheckedUpdateWithoutExperiencesInput>
  }

  export type TechnicienUpdateWithoutExperiencesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutTechnicienNestedInput
    candidatures?: CandidatureUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUpdateManyWithoutTechniciensNestedInput
    demandesTraitees?: DemandeInterventionUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienUncheckedUpdateWithoutExperiencesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUncheckedUpdateManyWithoutTechniciensNestedInput
    demandesTraitees?: DemandeInterventionUncheckedUpdateManyWithoutTechnicienNestedInput
  }

  export type DemandeInterventionCreateWithoutCategorieInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    createdAt?: Date | string
    particulier: ParticulierCreateNestedOneWithoutDemandesInput
    technicien?: TechnicienCreateNestedOneWithoutDemandesTraiteesInput
    candidatures?: CandidatureCreateNestedManyWithoutDemandeInput
    signalements?: SignalementCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionUncheckedCreateWithoutCategorieInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    technicienId?: string | null
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutDemandeInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionCreateOrConnectWithoutCategorieInput = {
    where: DemandeInterventionWhereUniqueInput
    create: XOR<DemandeInterventionCreateWithoutCategorieInput, DemandeInterventionUncheckedCreateWithoutCategorieInput>
  }

  export type DemandeInterventionCreateManyCategorieInputEnvelope = {
    data: DemandeInterventionCreateManyCategorieInput | DemandeInterventionCreateManyCategorieInput[]
    skipDuplicates?: boolean
  }

  export type DemandeInterventionUpsertWithWhereUniqueWithoutCategorieInput = {
    where: DemandeInterventionWhereUniqueInput
    update: XOR<DemandeInterventionUpdateWithoutCategorieInput, DemandeInterventionUncheckedUpdateWithoutCategorieInput>
    create: XOR<DemandeInterventionCreateWithoutCategorieInput, DemandeInterventionUncheckedCreateWithoutCategorieInput>
  }

  export type DemandeInterventionUpdateWithWhereUniqueWithoutCategorieInput = {
    where: DemandeInterventionWhereUniqueInput
    data: XOR<DemandeInterventionUpdateWithoutCategorieInput, DemandeInterventionUncheckedUpdateWithoutCategorieInput>
  }

  export type DemandeInterventionUpdateManyWithWhereWithoutCategorieInput = {
    where: DemandeInterventionScalarWhereInput
    data: XOR<DemandeInterventionUpdateManyMutationInput, DemandeInterventionUncheckedUpdateManyWithoutCategorieInput>
  }

  export type ParticulierCreateWithoutDemandesInput = {
    id?: string
    utilisateur: UtilisateurCreateNestedOneWithoutParticulierInput
    avis?: AvisCreateNestedManyWithoutParticulierInput
    signalements?: SignalementCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierUncheckedCreateWithoutDemandesInput = {
    id?: string
    utilisateurId: string
    avis?: AvisUncheckedCreateNestedManyWithoutParticulierInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierCreateOrConnectWithoutDemandesInput = {
    where: ParticulierWhereUniqueInput
    create: XOR<ParticulierCreateWithoutDemandesInput, ParticulierUncheckedCreateWithoutDemandesInput>
  }

  export type TechnicienCreateWithoutDemandesTraiteesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    createdAt?: Date | string
    utilisateur: UtilisateurCreateNestedOneWithoutTechnicienInput
    candidatures?: CandidatureCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienUncheckedCreateWithoutDemandesTraiteesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    utilisateurId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutTechnicienInput
    competences?: CompetenceUncheckedCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceUncheckedCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienCreateOrConnectWithoutDemandesTraiteesInput = {
    where: TechnicienWhereUniqueInput
    create: XOR<TechnicienCreateWithoutDemandesTraiteesInput, TechnicienUncheckedCreateWithoutDemandesTraiteesInput>
  }

  export type CategorieInterventionCreateWithoutDemandesInput = {
    id?: string
    description: string
  }

  export type CategorieInterventionUncheckedCreateWithoutDemandesInput = {
    id?: string
    description: string
  }

  export type CategorieInterventionCreateOrConnectWithoutDemandesInput = {
    where: CategorieInterventionWhereUniqueInput
    create: XOR<CategorieInterventionCreateWithoutDemandesInput, CategorieInterventionUncheckedCreateWithoutDemandesInput>
  }

  export type CandidatureCreateWithoutDemandeInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    technicien: TechnicienCreateNestedOneWithoutCandidaturesInput
  }

  export type CandidatureUncheckedCreateWithoutDemandeInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    technicienId: string
  }

  export type CandidatureCreateOrConnectWithoutDemandeInput = {
    where: CandidatureWhereUniqueInput
    create: XOR<CandidatureCreateWithoutDemandeInput, CandidatureUncheckedCreateWithoutDemandeInput>
  }

  export type CandidatureCreateManyDemandeInputEnvelope = {
    data: CandidatureCreateManyDemandeInput | CandidatureCreateManyDemandeInput[]
    skipDuplicates?: boolean
  }

  export type SignalementCreateWithoutDemandeInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    createdAt?: Date | string
    particulier: ParticulierCreateNestedOneWithoutSignalementsInput
  }

  export type SignalementUncheckedCreateWithoutDemandeInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    particulierId: string
    createdAt?: Date | string
  }

  export type SignalementCreateOrConnectWithoutDemandeInput = {
    where: SignalementWhereUniqueInput
    create: XOR<SignalementCreateWithoutDemandeInput, SignalementUncheckedCreateWithoutDemandeInput>
  }

  export type SignalementCreateManyDemandeInputEnvelope = {
    data: SignalementCreateManyDemandeInput | SignalementCreateManyDemandeInput[]
    skipDuplicates?: boolean
  }

  export type ParticulierUpsertWithoutDemandesInput = {
    update: XOR<ParticulierUpdateWithoutDemandesInput, ParticulierUncheckedUpdateWithoutDemandesInput>
    create: XOR<ParticulierCreateWithoutDemandesInput, ParticulierUncheckedCreateWithoutDemandesInput>
    where?: ParticulierWhereInput
  }

  export type ParticulierUpdateToOneWithWhereWithoutDemandesInput = {
    where?: ParticulierWhereInput
    data: XOR<ParticulierUpdateWithoutDemandesInput, ParticulierUncheckedUpdateWithoutDemandesInput>
  }

  export type ParticulierUpdateWithoutDemandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutParticulierNestedInput
    avis?: AvisUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUpdateManyWithoutParticulierNestedInput
  }

  export type ParticulierUncheckedUpdateWithoutDemandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    avis?: AvisUncheckedUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutParticulierNestedInput
  }

  export type TechnicienUpsertWithoutDemandesTraiteesInput = {
    update: XOR<TechnicienUpdateWithoutDemandesTraiteesInput, TechnicienUncheckedUpdateWithoutDemandesTraiteesInput>
    create: XOR<TechnicienCreateWithoutDemandesTraiteesInput, TechnicienUncheckedCreateWithoutDemandesTraiteesInput>
    where?: TechnicienWhereInput
  }

  export type TechnicienUpdateToOneWithWhereWithoutDemandesTraiteesInput = {
    where?: TechnicienWhereInput
    data: XOR<TechnicienUpdateWithoutDemandesTraiteesInput, TechnicienUncheckedUpdateWithoutDemandesTraiteesInput>
  }

  export type TechnicienUpdateWithoutDemandesTraiteesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutTechnicienNestedInput
    candidatures?: CandidatureUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienUncheckedUpdateWithoutDemandesTraiteesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutTechnicienNestedInput
    competences?: CompetenceUncheckedUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUncheckedUpdateManyWithoutTechnicienNestedInput
  }

  export type CategorieInterventionUpsertWithoutDemandesInput = {
    update: XOR<CategorieInterventionUpdateWithoutDemandesInput, CategorieInterventionUncheckedUpdateWithoutDemandesInput>
    create: XOR<CategorieInterventionCreateWithoutDemandesInput, CategorieInterventionUncheckedCreateWithoutDemandesInput>
    where?: CategorieInterventionWhereInput
  }

  export type CategorieInterventionUpdateToOneWithWhereWithoutDemandesInput = {
    where?: CategorieInterventionWhereInput
    data: XOR<CategorieInterventionUpdateWithoutDemandesInput, CategorieInterventionUncheckedUpdateWithoutDemandesInput>
  }

  export type CategorieInterventionUpdateWithoutDemandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type CategorieInterventionUncheckedUpdateWithoutDemandesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
  }

  export type CandidatureUpsertWithWhereUniqueWithoutDemandeInput = {
    where: CandidatureWhereUniqueInput
    update: XOR<CandidatureUpdateWithoutDemandeInput, CandidatureUncheckedUpdateWithoutDemandeInput>
    create: XOR<CandidatureCreateWithoutDemandeInput, CandidatureUncheckedCreateWithoutDemandeInput>
  }

  export type CandidatureUpdateWithWhereUniqueWithoutDemandeInput = {
    where: CandidatureWhereUniqueInput
    data: XOR<CandidatureUpdateWithoutDemandeInput, CandidatureUncheckedUpdateWithoutDemandeInput>
  }

  export type CandidatureUpdateManyWithWhereWithoutDemandeInput = {
    where: CandidatureScalarWhereInput
    data: XOR<CandidatureUpdateManyMutationInput, CandidatureUncheckedUpdateManyWithoutDemandeInput>
  }

  export type SignalementUpsertWithWhereUniqueWithoutDemandeInput = {
    where: SignalementWhereUniqueInput
    update: XOR<SignalementUpdateWithoutDemandeInput, SignalementUncheckedUpdateWithoutDemandeInput>
    create: XOR<SignalementCreateWithoutDemandeInput, SignalementUncheckedCreateWithoutDemandeInput>
  }

  export type SignalementUpdateWithWhereUniqueWithoutDemandeInput = {
    where: SignalementWhereUniqueInput
    data: XOR<SignalementUpdateWithoutDemandeInput, SignalementUncheckedUpdateWithoutDemandeInput>
  }

  export type SignalementUpdateManyWithWhereWithoutDemandeInput = {
    where: SignalementScalarWhereInput
    data: XOR<SignalementUpdateManyMutationInput, SignalementUncheckedUpdateManyWithoutDemandeInput>
  }

  export type DemandeInterventionCreateWithoutCandidaturesInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    createdAt?: Date | string
    particulier: ParticulierCreateNestedOneWithoutDemandesInput
    technicien?: TechnicienCreateNestedOneWithoutDemandesTraiteesInput
    categorie: CategorieInterventionCreateNestedOneWithoutDemandesInput
    signalements?: SignalementCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionUncheckedCreateWithoutCandidaturesInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    technicienId?: string | null
    categorieId: string
    createdAt?: Date | string
    signalements?: SignalementUncheckedCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionCreateOrConnectWithoutCandidaturesInput = {
    where: DemandeInterventionWhereUniqueInput
    create: XOR<DemandeInterventionCreateWithoutCandidaturesInput, DemandeInterventionUncheckedCreateWithoutCandidaturesInput>
  }

  export type TechnicienCreateWithoutCandidaturesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    createdAt?: Date | string
    utilisateur: UtilisateurCreateNestedOneWithoutTechnicienInput
    competences?: CompetenceCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienUncheckedCreateWithoutCandidaturesInput = {
    id?: string
    tarifHoraire?: number | null
    disponibilite?: boolean
    adresse?: string | null
    photoProfil?: string | null
    statutTech?: string | null
    cniRecto?: string | null
    cniVerso?: string | null
    dateInscription?: Date | string
    utilisateurId: string
    createdAt?: Date | string
    competences?: CompetenceUncheckedCreateNestedManyWithoutTechniciensInput
    experiences?: ExperienceUncheckedCreateNestedManyWithoutTechnicienInput
    demandesTraitees?: DemandeInterventionUncheckedCreateNestedManyWithoutTechnicienInput
  }

  export type TechnicienCreateOrConnectWithoutCandidaturesInput = {
    where: TechnicienWhereUniqueInput
    create: XOR<TechnicienCreateWithoutCandidaturesInput, TechnicienUncheckedCreateWithoutCandidaturesInput>
  }

  export type DemandeInterventionUpsertWithoutCandidaturesInput = {
    update: XOR<DemandeInterventionUpdateWithoutCandidaturesInput, DemandeInterventionUncheckedUpdateWithoutCandidaturesInput>
    create: XOR<DemandeInterventionCreateWithoutCandidaturesInput, DemandeInterventionUncheckedCreateWithoutCandidaturesInput>
    where?: DemandeInterventionWhereInput
  }

  export type DemandeInterventionUpdateToOneWithWhereWithoutCandidaturesInput = {
    where?: DemandeInterventionWhereInput
    data: XOR<DemandeInterventionUpdateWithoutCandidaturesInput, DemandeInterventionUncheckedUpdateWithoutCandidaturesInput>
  }

  export type DemandeInterventionUpdateWithoutCandidaturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutDemandesNestedInput
    technicien?: TechnicienUpdateOneWithoutDemandesTraiteesNestedInput
    categorie?: CategorieInterventionUpdateOneRequiredWithoutDemandesNestedInput
    signalements?: SignalementUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateWithoutCandidaturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signalements?: SignalementUncheckedUpdateManyWithoutDemandeNestedInput
  }

  export type TechnicienUpsertWithoutCandidaturesInput = {
    update: XOR<TechnicienUpdateWithoutCandidaturesInput, TechnicienUncheckedUpdateWithoutCandidaturesInput>
    create: XOR<TechnicienCreateWithoutCandidaturesInput, TechnicienUncheckedCreateWithoutCandidaturesInput>
    where?: TechnicienWhereInput
  }

  export type TechnicienUpdateToOneWithWhereWithoutCandidaturesInput = {
    where?: TechnicienWhereInput
    data: XOR<TechnicienUpdateWithoutCandidaturesInput, TechnicienUncheckedUpdateWithoutCandidaturesInput>
  }

  export type TechnicienUpdateWithoutCandidaturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutTechnicienNestedInput
    competences?: CompetenceUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienUncheckedUpdateWithoutCandidaturesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    competences?: CompetenceUncheckedUpdateManyWithoutTechniciensNestedInput
    experiences?: ExperienceUncheckedUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUncheckedUpdateManyWithoutTechnicienNestedInput
  }

  export type ParticulierCreateWithoutAvisInput = {
    id?: string
    utilisateur: UtilisateurCreateNestedOneWithoutParticulierInput
    demandes?: DemandeInterventionCreateNestedManyWithoutParticulierInput
    signalements?: SignalementCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierUncheckedCreateWithoutAvisInput = {
    id?: string
    utilisateurId: string
    demandes?: DemandeInterventionUncheckedCreateNestedManyWithoutParticulierInput
    signalements?: SignalementUncheckedCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierCreateOrConnectWithoutAvisInput = {
    where: ParticulierWhereUniqueInput
    create: XOR<ParticulierCreateWithoutAvisInput, ParticulierUncheckedCreateWithoutAvisInput>
  }

  export type ParticulierUpsertWithoutAvisInput = {
    update: XOR<ParticulierUpdateWithoutAvisInput, ParticulierUncheckedUpdateWithoutAvisInput>
    create: XOR<ParticulierCreateWithoutAvisInput, ParticulierUncheckedCreateWithoutAvisInput>
    where?: ParticulierWhereInput
  }

  export type ParticulierUpdateToOneWithWhereWithoutAvisInput = {
    where?: ParticulierWhereInput
    data: XOR<ParticulierUpdateWithoutAvisInput, ParticulierUncheckedUpdateWithoutAvisInput>
  }

  export type ParticulierUpdateWithoutAvisInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutParticulierNestedInput
    demandes?: DemandeInterventionUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUpdateManyWithoutParticulierNestedInput
  }

  export type ParticulierUncheckedUpdateWithoutAvisInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    demandes?: DemandeInterventionUncheckedUpdateManyWithoutParticulierNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutParticulierNestedInput
  }

  export type ParticulierCreateWithoutSignalementsInput = {
    id?: string
    utilisateur: UtilisateurCreateNestedOneWithoutParticulierInput
    demandes?: DemandeInterventionCreateNestedManyWithoutParticulierInput
    avis?: AvisCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierUncheckedCreateWithoutSignalementsInput = {
    id?: string
    utilisateurId: string
    demandes?: DemandeInterventionUncheckedCreateNestedManyWithoutParticulierInput
    avis?: AvisUncheckedCreateNestedManyWithoutParticulierInput
  }

  export type ParticulierCreateOrConnectWithoutSignalementsInput = {
    where: ParticulierWhereUniqueInput
    create: XOR<ParticulierCreateWithoutSignalementsInput, ParticulierUncheckedCreateWithoutSignalementsInput>
  }

  export type DemandeInterventionCreateWithoutSignalementsInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    createdAt?: Date | string
    particulier: ParticulierCreateNestedOneWithoutDemandesInput
    technicien?: TechnicienCreateNestedOneWithoutDemandesTraiteesInput
    categorie: CategorieInterventionCreateNestedOneWithoutDemandesInput
    candidatures?: CandidatureCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionUncheckedCreateWithoutSignalementsInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    technicienId?: string | null
    categorieId: string
    createdAt?: Date | string
    candidatures?: CandidatureUncheckedCreateNestedManyWithoutDemandeInput
  }

  export type DemandeInterventionCreateOrConnectWithoutSignalementsInput = {
    where: DemandeInterventionWhereUniqueInput
    create: XOR<DemandeInterventionCreateWithoutSignalementsInput, DemandeInterventionUncheckedCreateWithoutSignalementsInput>
  }

  export type ParticulierUpsertWithoutSignalementsInput = {
    update: XOR<ParticulierUpdateWithoutSignalementsInput, ParticulierUncheckedUpdateWithoutSignalementsInput>
    create: XOR<ParticulierCreateWithoutSignalementsInput, ParticulierUncheckedCreateWithoutSignalementsInput>
    where?: ParticulierWhereInput
  }

  export type ParticulierUpdateToOneWithWhereWithoutSignalementsInput = {
    where?: ParticulierWhereInput
    data: XOR<ParticulierUpdateWithoutSignalementsInput, ParticulierUncheckedUpdateWithoutSignalementsInput>
  }

  export type ParticulierUpdateWithoutSignalementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutParticulierNestedInput
    demandes?: DemandeInterventionUpdateManyWithoutParticulierNestedInput
    avis?: AvisUpdateManyWithoutParticulierNestedInput
  }

  export type ParticulierUncheckedUpdateWithoutSignalementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    demandes?: DemandeInterventionUncheckedUpdateManyWithoutParticulierNestedInput
    avis?: AvisUncheckedUpdateManyWithoutParticulierNestedInput
  }

  export type DemandeInterventionUpsertWithoutSignalementsInput = {
    update: XOR<DemandeInterventionUpdateWithoutSignalementsInput, DemandeInterventionUncheckedUpdateWithoutSignalementsInput>
    create: XOR<DemandeInterventionCreateWithoutSignalementsInput, DemandeInterventionUncheckedCreateWithoutSignalementsInput>
    where?: DemandeInterventionWhereInput
  }

  export type DemandeInterventionUpdateToOneWithWhereWithoutSignalementsInput = {
    where?: DemandeInterventionWhereInput
    data: XOR<DemandeInterventionUpdateWithoutSignalementsInput, DemandeInterventionUncheckedUpdateWithoutSignalementsInput>
  }

  export type DemandeInterventionUpdateWithoutSignalementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutDemandesNestedInput
    technicien?: TechnicienUpdateOneWithoutDemandesTraiteesNestedInput
    categorie?: CategorieInterventionUpdateOneRequiredWithoutDemandesNestedInput
    candidatures?: CandidatureUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateWithoutSignalementsInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutDemandeNestedInput
  }

  export type UtilisateurCreateWithoutSupportsInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierCreateNestedOneWithoutUtilisateurInput
    technicien?: TechnicienCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurCreateNestedOneWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutSupportsInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierUncheckedCreateNestedOneWithoutUtilisateurInput
    technicien?: TechnicienUncheckedCreateNestedOneWithoutUtilisateurInput
    administrateur?: AdministrateurUncheckedCreateNestedOneWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutSupportsInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutSupportsInput, UtilisateurUncheckedCreateWithoutSupportsInput>
  }

  export type UtilisateurUpsertWithoutSupportsInput = {
    update: XOR<UtilisateurUpdateWithoutSupportsInput, UtilisateurUncheckedUpdateWithoutSupportsInput>
    create: XOR<UtilisateurCreateWithoutSupportsInput, UtilisateurUncheckedCreateWithoutSupportsInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutSupportsInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutSupportsInput, UtilisateurUncheckedUpdateWithoutSupportsInput>
  }

  export type UtilisateurUpdateWithoutSupportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneWithoutUtilisateurNestedInput
    technicien?: TechnicienUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUpdateOneWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutSupportsInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUncheckedUpdateOneWithoutUtilisateurNestedInput
    technicien?: TechnicienUncheckedUpdateOneWithoutUtilisateurNestedInput
    administrateur?: AdministrateurUncheckedUpdateOneWithoutUtilisateurNestedInput
  }

  export type UtilisateurCreateWithoutAdministrateurInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierCreateNestedOneWithoutUtilisateurInput
    technicien?: TechnicienCreateNestedOneWithoutUtilisateurInput
    supports?: SupportCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurUncheckedCreateWithoutAdministrateurInput = {
    id?: string
    nom: string
    email: string
    motDePasse: string
    numTel?: string | null
    role: $Enums.Role
    createdAt?: Date | string
    updatedAt?: Date | string
    particulier?: ParticulierUncheckedCreateNestedOneWithoutUtilisateurInput
    technicien?: TechnicienUncheckedCreateNestedOneWithoutUtilisateurInput
    supports?: SupportUncheckedCreateNestedManyWithoutUtilisateurInput
  }

  export type UtilisateurCreateOrConnectWithoutAdministrateurInput = {
    where: UtilisateurWhereUniqueInput
    create: XOR<UtilisateurCreateWithoutAdministrateurInput, UtilisateurUncheckedCreateWithoutAdministrateurInput>
  }

  export type UtilisateurUpsertWithoutAdministrateurInput = {
    update: XOR<UtilisateurUpdateWithoutAdministrateurInput, UtilisateurUncheckedUpdateWithoutAdministrateurInput>
    create: XOR<UtilisateurCreateWithoutAdministrateurInput, UtilisateurUncheckedCreateWithoutAdministrateurInput>
    where?: UtilisateurWhereInput
  }

  export type UtilisateurUpdateToOneWithWhereWithoutAdministrateurInput = {
    where?: UtilisateurWhereInput
    data: XOR<UtilisateurUpdateWithoutAdministrateurInput, UtilisateurUncheckedUpdateWithoutAdministrateurInput>
  }

  export type UtilisateurUpdateWithoutAdministrateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneWithoutUtilisateurNestedInput
    technicien?: TechnicienUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUpdateManyWithoutUtilisateurNestedInput
  }

  export type UtilisateurUncheckedUpdateWithoutAdministrateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    nom?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    motDePasse?: StringFieldUpdateOperationsInput | string
    numTel?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUncheckedUpdateOneWithoutUtilisateurNestedInput
    technicien?: TechnicienUncheckedUpdateOneWithoutUtilisateurNestedInput
    supports?: SupportUncheckedUpdateManyWithoutUtilisateurNestedInput
  }

  export type ActivationTokenCreateManyUserInput = {
    id?: string
    token: string
    used?: boolean
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type ActivationTokenUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    used?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivationTokenUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    used?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ActivationTokenUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    token?: StringFieldUpdateOperationsInput | string
    used?: BoolFieldUpdateOperationsInput | boolean
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SupportCreateManyUtilisateurInput = {
    id?: string
    message: string
    statut: $Enums.StatutSupport
    dateCreation?: Date | string
    dateReponse?: Date | string | null
  }

  export type SupportUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSupportFieldUpdateOperationsInput | $Enums.StatutSupport
    dateCreation?: DateTimeFieldUpdateOperationsInput | Date | string
    dateReponse?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SupportUncheckedUpdateWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSupportFieldUpdateOperationsInput | $Enums.StatutSupport
    dateCreation?: DateTimeFieldUpdateOperationsInput | Date | string
    dateReponse?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type SupportUncheckedUpdateManyWithoutUtilisateurInput = {
    id?: StringFieldUpdateOperationsInput | string
    message?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSupportFieldUpdateOperationsInput | $Enums.StatutSupport
    dateCreation?: DateTimeFieldUpdateOperationsInput | Date | string
    dateReponse?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DemandeInterventionCreateManyParticulierInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    technicienId?: string | null
    categorieId: string
    createdAt?: Date | string
  }

  export type AvisCreateManyParticulierInput = {
    id?: string
    note: number
    commentaire: string
    date?: Date | string
  }

  export type SignalementCreateManyParticulierInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    demandeId: string
    createdAt?: Date | string
  }

  export type DemandeInterventionUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    technicien?: TechnicienUpdateOneWithoutDemandesTraiteesNestedInput
    categorie?: CategorieInterventionUpdateOneRequiredWithoutDemandesNestedInput
    candidatures?: CandidatureUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateManyWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AvisUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    note?: IntFieldUpdateOperationsInput | number
    commentaire?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AvisUncheckedUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    note?: IntFieldUpdateOperationsInput | number
    commentaire?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AvisUncheckedUpdateManyWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    note?: IntFieldUpdateOperationsInput | number
    commentaire?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignalementUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    demande?: DemandeInterventionUpdateOneRequiredWithoutSignalementsNestedInput
  }

  export type SignalementUncheckedUpdateWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    demandeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignalementUncheckedUpdateManyWithoutParticulierInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    demandeId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidatureCreateManyTechnicienInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    demandeId: string
  }

  export type ExperienceCreateManyTechnicienInput = {
    id?: string
    nombreAnnees: number
    description: string
    periodeDebut: Date | string
    periodeFin?: Date | string | null
  }

  export type DemandeInterventionCreateManyTechnicienInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    categorieId: string
    createdAt?: Date | string
  }

  export type CandidatureUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    demande?: DemandeInterventionUpdateOneRequiredWithoutCandidaturesNestedInput
  }

  export type CandidatureUncheckedUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    demandeId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidatureUncheckedUpdateManyWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    demandeId?: StringFieldUpdateOperationsInput | string
  }

  export type CompetenceUpdateWithoutTechniciensInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    niveau?: StringFieldUpdateOperationsInput | string
    categorie?: StringFieldUpdateOperationsInput | string
  }

  export type CompetenceUncheckedUpdateWithoutTechniciensInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    niveau?: StringFieldUpdateOperationsInput | string
    categorie?: StringFieldUpdateOperationsInput | string
  }

  export type CompetenceUncheckedUpdateManyWithoutTechniciensInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    niveau?: StringFieldUpdateOperationsInput | string
    categorie?: StringFieldUpdateOperationsInput | string
  }

  export type ExperienceUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombreAnnees?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    periodeDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    periodeFin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ExperienceUncheckedUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombreAnnees?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    periodeDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    periodeFin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type ExperienceUncheckedUpdateManyWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    nombreAnnees?: IntFieldUpdateOperationsInput | number
    description?: StringFieldUpdateOperationsInput | string
    periodeDebut?: DateTimeFieldUpdateOperationsInput | Date | string
    periodeFin?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type DemandeInterventionUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutDemandesNestedInput
    categorie?: CategorieInterventionUpdateOneRequiredWithoutDemandesNestedInput
    candidatures?: CandidatureUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateManyWithoutTechnicienInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    categorieId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TechnicienUpdateWithoutCompetencesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateur?: UtilisateurUpdateOneRequiredWithoutTechnicienNestedInput
    candidatures?: CandidatureUpdateManyWithoutTechnicienNestedInput
    experiences?: ExperienceUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienUncheckedUpdateWithoutCompetencesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutTechnicienNestedInput
    experiences?: ExperienceUncheckedUpdateManyWithoutTechnicienNestedInput
    demandesTraitees?: DemandeInterventionUncheckedUpdateManyWithoutTechnicienNestedInput
  }

  export type TechnicienUncheckedUpdateManyWithoutCompetencesInput = {
    id?: StringFieldUpdateOperationsInput | string
    tarifHoraire?: NullableFloatFieldUpdateOperationsInput | number | null
    disponibilite?: BoolFieldUpdateOperationsInput | boolean
    adresse?: NullableStringFieldUpdateOperationsInput | string | null
    photoProfil?: NullableStringFieldUpdateOperationsInput | string | null
    statutTech?: NullableStringFieldUpdateOperationsInput | string | null
    cniRecto?: NullableStringFieldUpdateOperationsInput | string | null
    cniVerso?: NullableStringFieldUpdateOperationsInput | string | null
    dateInscription?: DateTimeFieldUpdateOperationsInput | Date | string
    utilisateurId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type DemandeInterventionCreateManyCategorieInput = {
    id?: string
    description: string
    date?: Date | string
    statut: $Enums.StatutDemande
    particulierId: string
    technicienId?: string | null
    createdAt?: Date | string
  }

  export type DemandeInterventionUpdateWithoutCategorieInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutDemandesNestedInput
    technicien?: TechnicienUpdateOneWithoutDemandesTraiteesNestedInput
    candidatures?: CandidatureUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateWithoutCategorieInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidatures?: CandidatureUncheckedUpdateManyWithoutDemandeNestedInput
    signalements?: SignalementUncheckedUpdateManyWithoutDemandeNestedInput
  }

  export type DemandeInterventionUncheckedUpdateManyWithoutCategorieInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutDemandeFieldUpdateOperationsInput | $Enums.StatutDemande
    particulierId?: StringFieldUpdateOperationsInput | string
    technicienId?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidatureCreateManyDemandeInput = {
    id?: string
    dateC?: Date | string
    statut: $Enums.StatutCandidature
    technicienId: string
  }

  export type SignalementCreateManyDemandeInput = {
    id?: string
    motif: string
    description: string
    statut: $Enums.StatutSignalement
    particulierId: string
    createdAt?: Date | string
  }

  export type CandidatureUpdateWithoutDemandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    technicien?: TechnicienUpdateOneRequiredWithoutCandidaturesNestedInput
  }

  export type CandidatureUncheckedUpdateWithoutDemandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    technicienId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidatureUncheckedUpdateManyWithoutDemandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    dateC?: DateTimeFieldUpdateOperationsInput | Date | string
    statut?: EnumStatutCandidatureFieldUpdateOperationsInput | $Enums.StatutCandidature
    technicienId?: StringFieldUpdateOperationsInput | string
  }

  export type SignalementUpdateWithoutDemandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    particulier?: ParticulierUpdateOneRequiredWithoutSignalementsNestedInput
  }

  export type SignalementUncheckedUpdateWithoutDemandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    particulierId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignalementUncheckedUpdateManyWithoutDemandeInput = {
    id?: StringFieldUpdateOperationsInput | string
    motif?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    statut?: EnumStatutSignalementFieldUpdateOperationsInput | $Enums.StatutSignalement
    particulierId?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}