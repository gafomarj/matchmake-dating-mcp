// For a trusted Node MCP host after the user has reviewed the fields and image.
// Supply bytes from the selected attachment directly, without model-generated file paths.
export function withApprovedPhoto(args, bytes) {
  if (args.approved !== true || !args.operation_id || args.photo || args.photo_base64)
    throw new Error('Expected a reviewed action and one approved attachment')
  if (!(bytes instanceof Uint8Array) || !bytes.length || bytes.length > 4500000)
    throw new Error('Choose a JPEG, PNG or WebP up to 4.5 MB')
  return {...args, photo_base64: Buffer.from(bytes).toString('base64')}
}
