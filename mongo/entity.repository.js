"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityRepository = void 0;
class EntityRepository {
    constructor(entityModel) {
        this.entityModel = entityModel;
    }
    async findOne(entityFilterQuery, projection) {
        return this.entityModel.findOne(entityFilterQuery, Object.assign({ _id: 0, __v: 0 }, projection)).exec();
    }
    async find(entityFilterQuery, projection) {
        return this.entityModel.find(entityFilterQuery, projection).exec();
    }
    async create(createEntityData) {
        const entity = new this.entityModel(createEntityData);
        return entity.save();
    }
    async findOneAndUpdate(entityFilterQuery, updateEntityData) {
        return this.entityModel.findOneAndUpdate(entityFilterQuery, updateEntityData, {
            new: true
        }).exec();
    }
    async updateMany(entityFilterQuery, updateEntityData) {
        return this.entityModel.updateMany(entityFilterQuery, updateEntityData).exec();
    }
    async updateOne(entityFilterQuery, updateEntityData) {
        return this.entityModel.updateOne(entityFilterQuery, updateEntityData).exec();
    }
    async deleteMany(entityFilterQuery) {
        const deleteResult = await this.entityModel.deleteMany(entityFilterQuery).exec();
        return deleteResult.deletedCount >= 1;
    }
    async deleteOne(entityFilterQuery) {
        const deleteResult = await this.entityModel.deleteOne(entityFilterQuery).exec();
        return deleteResult.deletedCount >= 1;
    }
}
exports.EntityRepository = EntityRepository;
//# sourceMappingURL=entity.repository.js.map