export async function createAddressAction(
  data: AddressSchemaOutputType,
): Promise<AddressFormState> {
  try {
    const { user } = await getAuth();

    if (!user)
      return {
        errors: {
          _form: ['برای ثبت آدرس ابتدا باید وارد حساب کاربری خود شوید.'],
        },
        values: data,
      };

    await createAddress({ ...data, userId: user.id });
  } catch (err) {
    if (isRedirectError(err)) {
      throw err;
    }

    console.error('Create Address Error:', err);

    return {
      errors: { _form: ['خطا در ثبت آدرس. لطفاً دوباره تلاش کنید.'] },
      values: data,
    };
  }

  updateTag('addresses');
  return {
    errors: {},
  };
}
