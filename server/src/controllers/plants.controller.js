function validatePlant(body) {
  if (!body) {
    return "Request body is required";
  }

  if (typeof body.name !== "string" || body.name.trim() === "") {
    return "name is required and must be a string";
  }

  if (typeof body.location !== "string" || body.location.trim() === "") {
    return "location is required and must be a string";
  }

  if (
    typeof body.waterEveryDays !== "number" ||
    !Number.isInteger(body.waterEveryDays) ||
    body.waterEveryDays <= 0
  ) {
    return "waterEveryDays must be a positive whole number";
  }

  if (body.needsSun !== undefined && typeof body.needsSun !== "boolean") {
    return "needsSun must be true or false";
  }

  return null;
}
