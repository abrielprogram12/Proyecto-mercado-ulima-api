class RepositoryBase {
  constructor(model) {
    this.model = model;
  }

  async findAll(options = {}) {
    try {
      return await this.model.findAll(options);
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async findOne(id, options = {}) {
    try {
      return await this.model.findByPk(id, options);
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async create(entity) {
    try {
      return await this.model.create(entity);
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async update(entity) {
    try {
      const { id } = entity;
      const registro = await this.model.findByPk(id);
      if (!registro) {
        return null;
      }
      await registro.update(entity);
      return registro;
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async remove(id) {
    try {
      const eliminados = await this.model.destroy({
        where: { id }
      });
      return eliminados > 0;
    } catch (error) {
      console.error(error);
      return false;
    }
  }
}

export default RepositoryBase;
