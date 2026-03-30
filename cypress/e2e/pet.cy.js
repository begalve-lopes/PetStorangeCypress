import pet from "../fixtures/pet.json";
import listPets from "../fixtures/listPets.json";

describe("CRUD da api com Pet", () => {
  it("Postarray - Criar um pet", () => {
    cy.request({
      method: "POST",
      url: "/pet",
      body: pet,
    }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.id).to.eq(pet.id);
      expect(body.name).to.eq(pet.name);
      expect(body.category.name).to.eq(pet.category.name);
      expect(body.tags[0].id).to.eq(pet.tags[0].id);
      expect(body.tags[0].name).to.eq(pet.tags[0].name);
      expect(body.status).to.eq(pet.status);
    });
  });

  it("Get - da api com Pet", () => {
    cy.request({
      method: "GET",
      url: `/pet/${pet.id}`,
      body: pet,
    }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.id).to.eq(pet.id);
      expect(body.name).to.eq(pet.name);
      expect(body.category.name).to.eq(pet.category.name);
      expect(body.tags[0].id).to.eq(pet.tags[0].id);
      expect(body.tags[0].name).to.eq(pet.tags[0].name);
      expect(body.status).to.eq(pet.status);
    });
  });

  it("Put - da api com Pet", () => {
    pet.name = "Begas";
    cy.request({
      method: "PUT",
      url: "/pet",
      body: pet,
    }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.id).to.eq(pet.id);
      expect(body.name).to.eq(pet.name);
      expect(body.category.name).to.eq(pet.category.name);
      expect(body.tags[0].id).to.eq(pet.tags[0].id);
      expect(body.tags[0].name).to.eq(pet.tags[0].name);
      expect(body.status).to.eq(pet.status);
    });
  });

  it("Delete - da api com Pet", () => {
    cy.request({
      method: "DELETE",
      url: `/pet/${pet.id}`,
      body: pet,
    }).then(({ status, body }) => {
      expect(status).to.eq(200);
      expect(body.code).to.eq(200);
      expect(body.type).to.eq("unknown");
      expect(body.message).to.eq(`${pet.id}`);
    });
  });

  listPets.forEach((element) => {
    it("Post DDT - Criar um pet", () => {
      cy.request({
        method: "POST",
        url: "/pet",
        body: element,
      }).then(({ status, body }) => {
        expect(status).to.eq(200);
        expect(body.id).to.eq(element.id);
        expect(body.name).to.eq(element.name);
        expect(body.category.name).to.eq(element.category.name);
        expect(body.tags[0].id).to.eq(element.tags[0].id);
        expect(body.tags[0].name).to.eq(element.tags[0].name);
        
        expect(body.status).to.eq(element.status);
      });
    });
  });
});
