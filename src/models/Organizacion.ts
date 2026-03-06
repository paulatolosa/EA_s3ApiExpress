import mongoose, { Document, Schema } from 'mongoose';

export interface IOrganizacion {
    name: string;
}

export interface IOrganizacionModel extends IOrganizacion, Document {}

const OrganizacionSchema: Schema = new Schema(
    {
        name: { type: String, required: true }
    },
    {
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

OrganizacionSchema.virtual('misUsuarios', {
    ref: 'Usuario',
    localField: '_id',
    foreignField: 'organizacion',
    justOne: false
});

OrganizacionSchema.pre('findOneAndDelete', async function (next) {
    const organizationId = this.getQuery()._id;
    await mongoose.model('Usuario').deleteMany({ organizacion: organizationId });
    next();
});

export default mongoose.model<IOrganizacionModel>('Organizacion', OrganizacionSchema);
